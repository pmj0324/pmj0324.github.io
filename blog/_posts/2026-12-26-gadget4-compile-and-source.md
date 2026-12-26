---
title: "GADGET-4: compile과 source code 구조"
description: gcc로 compile해서 MUSIC의 IC로 돌리기까지
date: 2026-12-26 14:50:00 +0900
categories:
  - Cosmology
math: true
---

[IC 3편]({% post_url 2026-12-26-ic-music-dmo-baryon %})에서 MUSIC으로 만든 IC는 GADGET 형식의 파일이었다. 이 글은 그 파일을 받는 쪽의 이야기다. GADGET-4를 받아서 gcc로 compile하고, compile-time option과 parameter file을 정해서 돌리고, 그 과정에서 source code가 어떻게 짜여 있는지를 본다. 설치 순서만 적지 않고, `make`가 실제로 어떤 명령을 만들어 내는지와 실행 파일 안에서 무슨 일이 어떤 순서로 일어나는지까지 따라간다.

미리 밝혀 둘 것이 있다. 이 글은 GADGET-4의 공식 manual과 저장소의 파일을 읽고 쓴 것이고, 글을 쓰면서 code를 직접 받아서 compile하거나 돌리지는 않았다. 읽은 것은 저장소 `master`의 2026년 11월 9일 commit `c64a4a2d`다. 그래서 파일에서 그대로 옮긴 것과 그것을 바탕으로 필자가 짠 것을 구분해서 적는다. 설정 파일 가운데 "예시"라고 적은 것은 뒤쪽이고, 돌려서 확인한 것이 아니다.

GADGET은 Volker Springel이 만든 N-body와 SPH code다. gravity는 tree와 particle mesh를 섞은 TreePM으로, gas는 smoothed particle hydrodynamics로 푼다. 지금 공개된 것은 2005년의 GADGET-2와 2020년의 GADGET-4 두 가지이고, 이 글은 GADGET-4를 다룬다. 둘의 차이는 글의 끝에서 표로 정리한다.

## 필요한 것

manual이 적은 것은 다음과 같다.

| 무엇 | 조건 | 쓰이는 곳 |
|---|---|---|
| C++ compiler | C++11, gcc는 4.x 이상 | 전부 |
| GNU make, Python | | build 과정 |
| MPI | version 3.0 이상 | 전부. core 하나로 돌려도 필요하다 |
| GSL | | 시작할 때의 cosmology 적분 |
| FFTW3 | 기본은 single precision | TreePM, power spectrum, IC 생성 |
| HDF5 | | snapshot 입출력 |
| hwloc | 선택 | `IMPOSE_PINNING`을 켤 때만 |

세 가지를 짚어 둔다.

- **MPI는 반드시 있어야 한다.** GADGET-4는 MPI-3의 shared memory 기능을 쓰기 때문에 version 3.0보다 낮으면 안 된다. MPICH와 Open MPI 둘 다 된다.
- **FFTW는 MPI 판이 필요 없다.** GADGET-2는 MPI를 지원하는 FFTW 2.x가 있어야 했지만 GADGET-4는 통신을 직접 하므로 보통의 FFTW3이면 된다. 대신 기본 설정에서는 single precision library인 `libfftw3f`를 link한다. double precision만 깔려 있으면 link에서 멈춘다.
- **HDF5는 사실상 필수다.** HDF5 형식을 쓰지 않더라도 `Makefile`이 `-lhdf5`를 조건 없이 붙이기 때문이다.

Ubuntu나 Debian이면 배포판의 package로 모두 채울 수 있다. 아래의 package 이름은 배포판의 것이고 GADGET의 manual에 있는 것은 아니다.

```bash
sudo apt install build-essential git python3 libopenmpi-dev openmpi-bin libgsl-dev libfftw3-dev libhdf5-dev
```

cluster에서는 대개 module로 올린다. 이름은 cluster마다 다르지만 `module load gcc openmpi gsl fftw hdf5`와 같은 꼴이다. 저장소의 `buildsystem/Makefile.lib`은 FFTW, GSL, HDF5, hwloc을 받아서 `extlibs` 아래에 직접 build하는 도우미인데, 받는 version이 오래되었으니 package나 module을 쓸 수 있으면 그쪽이 낫다.

compiler가 무엇인지는 미리 확인해 둔다. GADGET은 `g++`를 직접 부르지 않고 MPI의 wrapper인 `mpicxx`를 부른다. wrapper가 실제로 어떤 compiler를 부르는지는 다음으로 본다.

```bash
mpicxx --version
```

Open MPI에서는 `mpicxx --showme`, MPICH에서는 `mpicxx -show`를 치면 wrapper가 덧붙이는 include 경로와 library까지 보인다.

## Code 받기

code는 Max Planck Computing and Data Facility의 GitLab에 있다.

```bash
git clone http://gitlab.mpcdf.mpg.de/vrs/gadget4
```

license는 GPL version 3이다. 받은 directory의 맨 위에는 다음이 있다.

| 이름 | 하는 일 |
|---|---|
| `Makefile` | build 전체를 맡는 GNU makefile 하나 |
| `Template-Config.sh` | compile-time option의 전체 목록. 복사해서 `Config.sh`를 만든다 |
| `Template-Makefile.systype` | system의 목록. 복사해서 `Makefile.systype`을 만든다 |
| `buildsystem/` | compiler와 library 경로를 적은 작은 파일들, 그리고 build에 쓰는 Python script |
| `src/` | source code 전부. 기능별 directory 26개 |
| `examples/` | 예제 여덟 개. 각자 `Config.sh`와 `param.txt`가 있다 |
| `documentation/` | manual의 원본 |

`Config.sh`와 `Makefile.systype`은 저장소에 없다. 쓰는 사람이 template을 복사해서 만드는 파일이고 `.gitignore`에 들어 있다.

## gcc로 compile하기

build는 파일 둘을 만들고 `make`를 치는 것이 전부다.

```bash
cp Template-Makefile.systype Makefile.systype
cp Template-Config.sh Config.sh
make -j 8
```

끝나면 같은 directory에 `Gadget4`라는 실행 파일이 생긴다. 그 사이에 일어나는 일이 그림 1이다. 하나씩 본다.

{% include gadget_build.html %}

### System을 고르기

`Makefile.systype`은 한 줄만 주석을 풀면 되는 파일이다.

```make
#SYSTYPE="Generic-gcc"
#SYSTYPE="Generic-intel"
#SYSTYPE="Generic-gcc-single"
#SYSTYPE="Generic-intel-single"
#SYSTYPE="Darwin"
```

`SYSTYPE`은 "어느 컴퓨터에서 어떤 compiler로"를 가리키는 이름이다. shell에서 `export SYSTYPE=Generic-gcc`로 줘도 되지만, `Makefile.systype`이 있으면 그 파일이 이긴다. `Makefile`은 이름마다 if 블록을 하나씩 갖고 있고, 블록은 `buildsystem/`의 파일 둘을 불러온다.

```make
ifeq ($(SYSTYPE),"Generic-gcc")
include buildsystem/Makefile.gen.libs
include buildsystem/Makefile.comp.gcc
endif
```

하나는 compiler를, 다른 하나는 library가 있는 곳을 정한다. `Generic-gcc`와 `Darwin`을 비롯한 여러 system이 같은 compiler 파일을 쓴다. `buildsystem/Makefile.comp.gcc`의 첫 두 줄이 이것이다.

```make
CPP      =  mpicxx  -std=c++11 # sets the C++-compiler
OPTIMIZE =  -ggdb -O3 -march=native  -Wall -Wno-format-security  # -Wdouble-promotion # -Wconversion    
```

- `mpicxx`는 위에서 본 wrapper다. 안에서 `g++`를 부른다.
- `-std=c++11`은 언어의 표준이다.
- `-O3`는 최적화의 단계다.
- `-march=native`는 compile하는 컴퓨터의 CPU가 가진 명령어를 모두 쓰라는 뜻이다. login node와 계산 node의 CPU가 다른 cluster에서는 이 option 때문에 실행 파일이 계산 node에서 `Illegal instruction`으로 죽을 수 있다. 그럴 때는 계산 node에서 compile하거나 `-march`를 계산 node의 CPU에 맞춰 적는다.
- `-ggdb`는 debugger가 쓸 정보를 넣는다. 속도에는 영향이 없다.
- `-Wall`은 경고를 켜고, `-Wno-format-security`는 그 가운데 하나를 끈다.

library 쪽은 조금 손이 간다. `Generic-gcc`가 불러오는 `Makefile.gen.libs`는 다음과 같이 시작한다.

```make
GSL_INCL   = -I$(LIB_DIR)/gsl/build/include
GSL_LIBS   = -L$(LIB_DIR)/gsl/build/lib
```

library가 `$(LIB_DIR)/gsl/build/` 같은 자리에 있다고 가정한 파일이다. 이것은 `Makefile.lib`이 직접 build했을 때의 배치이고, `LIB_DIR`은 `Makefile` 안에서 정해 주지 않는다. package나 module로 깐 library는 그 자리에 없으므로, 자기 system에 맞는 블록을 하나 만드는 편이 깔끔하다. manual은 system의 이름을 하나 정해서 `Makefile`에 if 블록을 만들고 거기서 `buildsystem/`의 짧은 파일 둘을 불러오라고 한다. 풀어 쓰면 세 가지다.

1. `Template-Makefile.systype`과 `Makefile.systype`에 이름을 한 줄 더한다.
2. `Makefile`의 "define available Systems" 부분에 if 블록을 더한다.
3. `buildsystem/`에 경로 파일을 만든다.

Ubuntu를 예로 들면 이렇게 된다. 이름과 경로는 필자가 정한 예시다.

```make
# Makefile.systype
SYSTYPE="Ubuntu"
```

```make
# Makefile의 "define available Systems"에 더하는 블록
ifeq ($(SYSTYPE),"Ubuntu")
include buildsystem/Makefile.comp.gcc
include buildsystem/Makefile.path.ubuntu
endif
```

```make
# buildsystem/Makefile.path.ubuntu
GSL_INCL   =
GSL_LIBS   =
FFTW_INCL  =
FFTW_LIBS  =
HDF5_INCL  = -I/usr/include/hdf5/serial
HDF5_LIBS  = -L/usr/lib/x86_64-linux-gnu/hdf5/serial
HWLOC_INCL =
HWLOC_LIBS =
```

GSL과 FFTW는 compiler가 원래 찾는 자리에 깔리므로 비워 둔다. HDF5만 Debian 계열에서 `hdf5/serial`이라는 directory 아래에 깔려서 경로를 적어야 한다. 자기 system의 경로는 `dpkg -L libhdf5-dev`나 `h5cc -show`로 확인한다. cluster에서는 module이 만들어 주는 환경 변수를 쓴다. 저장소의 `Makefile.path.supermuc-ng-gcc`가 `-I$(HDF5_BASE)/include`처럼 적은 것이 그 예다.

경로 파일에는 `-I`와 `-L`만 적는다는 점을 눈여겨본다. library의 이름은 `Makefile`이 붙인다.

```make
GSL_LIBS   += -lgsl -lgslcblas
HDF5_LIBS  += -lhdf5 -lz
MATH_LIBS  = -lm
```

FFTW는 `Config.sh`를 보고 정한다. `PMGRID`나 `NGENIC`이 켜져 있을 때만 붙이고, `DOUBLEPRECISION_FFTW`가 없으면 `-lfftw3f`, 있으면 `-lfftw3`이다.

### Config.sh가 header가 되기

`make`가 가장 먼저 하는 일은 `Config.sh`를 C++ header로 바꾸는 것이다. `Makefile`의 앞부분이 `buildsystem/config.py`를 부른다.

```make
$(BUILD_DIR)/gadgetconfig.h:  $(CONFIG) buildsystem/config.py
	$(PYTHON) buildsystem/config.py $(CONFIG) $(BUILD_DIR) $(CURDIR) $(SRC_DIR)
```

`config.py`는 `Config.sh`에서 주석이 아닌 줄을 읽는다. `PERIODIC`처럼 이름만 있는 줄은 `#define PERIODIC`이 되고, `PMGRID=512`처럼 값이 있는 줄은 `#define PMGRID 512`가 된다. 이렇게 만든 `build/gadgetconfig.h`를 모든 source file이 맨 먼저 include한다. `main.cc`의 첫 include가 이것이다.

```cpp
#include "gadgetconfig.h"
```

그러므로 `Config.sh`의 option은 실행할 때 읽는 설정이 아니다. `#ifdef`로 code의 일부를 넣고 빼는 preprocessor macro다. 꺼 둔 기능은 실행 파일에 아예 들어가지 않고, 입자 하나가 차지하는 memory도 그만큼 줄어든다. option을 하나라도 바꾸면 다시 compile해야 하는 이유이고, 입자 수가 큰 simulation에서 이 방식을 쓰는 이유다.

`Makefile`도 같은 header를 읽는다.

```make
CONFIGVARS := $(shell cat $(BUILD_DIR)/gadgetconfig.h)
```

그리고 그 안에 어떤 이름이 있는지에 따라 compile할 파일을 고른다. 예를 들어 `FOF`가 있을 때만 `src/fof/`가 들어간다.

```make
ifeq (FOF,$(findstring FOF,$(CONFIGVARS)))
OBJS    += fof/fof.o fof/fof_findgroups.o fof/fof_nearest.o fof/fof_io.o fof/foftree_build.o
```

`config.py`는 header 말고도 파일 둘을 더 만든다. 켜진 option의 목록을 출력하는 함수와, 그 목록을 HDF5 snapshot의 attribute로 적는 함수다. snapshot만 있으면 그것이 어떤 option으로 만든 것인지 알 수 있다.

### Compile과 link

object file을 만드는 규칙은 하나다.

```make
$(BUILD_DIR)/%.o: $(SRC_DIR)/%.cc $(INCL) $(GADGET_MAKEFILES)
	$(CPP) $(CFLAGS) -c $< -o $@
```

`CFLAGS`는 `OPTIMIZE`와 library들의 `-I` 경로, 그리고 `-Ibuild -Isrc`를 이은 것이다. 위의 Ubuntu 예에서 변수를 손으로 풀어 쓰면 `main.cc` 하나를 compile하는 명령은 다음과 같다.

```bash
mpicxx -std=c++11 -ggdb -O3 -march=native -Wall -Wno-format-security \
    -I/usr/include/hdf5/serial -Ibuild -Isrc \
    -c src/main/main.cc -o build/main/main.o
```

`src/`의 directory 구조가 `build/` 아래에 그대로 만들어지고 `.cc` 하나가 `.o` 하나가 된다. 마지막에 그것들을 모두 묶는다.

```make
$(EXEC): $(OBJS)
	$(LINKER) $(OPTIMIZE) $(OBJS) $(LIBS) -o $(EXEC)
```

`LINKER`는 따로 정하지 않으면 `CPP`와 같다. `PMGRID`를 켠 설정에서 풀어 쓰면 이렇게 된다.

```bash
mpicxx -std=c++11 -ggdb -O3 -march=native -Wall -Wno-format-security \
    build/main/begrun.o build/main/init.o build/main/main.o build/main/run.o ... \
    -lm -L/usr/lib/x86_64-linux-gnu/hdf5/serial -lhdf5 -lz -lgsl -lgslcblas -lfftw3f \
    -o Gadget4
```

두 명령은 `Makefile`의 규칙에 변수를 넣어서 쓴 것이고 실제 출력을 옮긴 것은 아니다. 실제로 쓰인 명령은 `make`가 한 줄씩 보여 준다.

규칙에서 하나 더 볼 것이 있다. object file 하나하나가 `$(INCL)` 전체와 makefile들에 의존한다. header 하나나 `Config.sh`를 고치면 전부 다시 compile된다는 뜻이다. 그래서 `make -j 8`처럼 병렬로 돌리는 것이 좋다.

### 검사와 그 밖의 target

`make`는 compile하기 전에 `buildsystem/check.py`로 몇 가지를 검사한다.

- source code가 쓰는 macro가 모두 `Template-Config.sh`에 있는지 본다.
- `Config.sh`에 켠 option이 실제로 어딘가에서 쓰이는지 본다. option의 이름을 잘못 적으면 여기서 걸린다.
- option과 parameter가 모두 manual에 적혀 있는지 본다.

이 검사를 건너뛰는 target이 `make build`인데 manual은 쓰지 말라고 한다. 그 밖에 알아 둘 것은 다음과 같다.

| 명령 | 하는 일 |
|---|---|
| `make clean` | object file과 실행 파일, 만들어진 header를 지운다 |
| `make CONFIG=A.sh EXEC=Gadget4-A` | 다른 이름의 설정 파일과 실행 파일을 쓴다 |
| `make DIR=runs/dmo` | `runs/dmo/Config.sh`를 읽고 `runs/dmo/build`에서 build해서 `runs/dmo/Gadget4`를 만든다 |

마지막 것이 쓸모가 크다. option이 실행 파일에 박히므로 simulation마다 실행 파일이 다르다. simulation의 directory에 `Config.sh`와 `param.txt`와 실행 파일을 함께 두면 무엇으로 돌렸는지 헷갈리지 않는다. 저장소의 `make-examples.sh`가 예제를 이 방법으로 build한다.

### 자주 걸리는 곳

`Makefile`을 읽어 보면 어디에서 막힐지 짐작할 수 있다. 직접 겪은 것을 적은 것이 아니고 파일에서 읽어 낸 것이다.

- **`python`이 없다.** `Makefile`에 `PYTHON = python`이라고 적혀 있다. `python3`만 있는 system에서는 `make PYTHON=python3`으로 넘긴다. 명령줄에서 준 변수는 makefile 안의 값보다 앞선다.
- **`hdf5.h`를 찾지 못한다.** `HDF5_INCL`이 틀린 것이다.
- **`-lfftw3f`를 찾지 못한다.** single precision FFTW가 없다. 깔거나, `Config.sh`에 `DOUBLEPRECISION_FFTW`를 켜서 `-lfftw3`을 쓰게 한다.
- **macOS.** `Darwin`이라는 system이 있지만 MacPorts의 `/opt/local`만 가정한다. Homebrew용 경로 파일은 저장소에 없으므로 위의 Ubuntu 예처럼 직접 만들어야 한다. Apple의 `g++`는 실제로는 clang이라는 점, 그리고 code가 Linux가 아닌 곳에서는 memory 보고와 core pinning 기능을 끈다는 점도 알아 둔다. macOS에서의 build는 필자가 확인하지 못했다.

## Config.sh

`Template-Config.sh`에는 option이 모두 적혀 있고 대부분 주석으로 꺼져 있다. 처음부터 켜져 있는 것은 셋이다. 주석을 빼고 옮긴다.

```bash
SELFGRAVITY
DOUBLEPRECISION=1
INITIAL_CONDITIONS_CONTAIN_ENTROPY
```

셋째 줄은 조심해야 한다. IC 파일의 gas에 internal energy가 아니라 entropy가 들어 있다는 뜻인데, MUSIC은 internal energy를 쓴다. template을 그대로 두고 gas가 있는 IC를 읽으면 온도가 전혀 다른 gas로 시작한다.

IC 3편에서 만든 것은 $$L = 100\,h^{-1}\,\mathrm{Mpc}$$에 입자 $$256^3$$개인 DMO였다. 그것을 돌리는 `Config.sh`의 예시는 다음과 같다. 저장소의 `examples/G2-lcdm-gas/Config.sh`에서 시작해서 고친 것이다.

```bash
# Config.sh (DMO, 예시)
PERIODIC
SELFGRAVITY
RANDOMIZE_DOMAINCENTER
PMGRID=512
NTYPES=2
NSOFTCLASSES=1
DOUBLEPRECISION=1
GADGET2_HEADER
```

| option | 뜻 |
|---|---|
| `PERIODIC` | periodic boundary. parameter file의 `BoxSize`가 쓰인다 |
| `SELFGRAVITY` | 입자끼리의 gravity를 계산한다 |
| `RANDOMIZE_DOMAINCENTER` | domain decomposition을 할 때마다 입자 전체를 무작위로 옮겨서 force error가 한자리에 쌓이지 않게 한다. manual은 거의 언제나 켜라고 한다 |
| `PMGRID=512` | TreePM을 켠다. 값은 mesh의 한 변의 cell 수다 |
| `NTYPES=2` | 입자의 종류 수. type 0은 gas이고 나머지는 collisionless다 |
| `NSOFTCLASSES=1` | softening length의 가짓수 |
| `DOUBLEPRECISION=1` | 입자의 자료를 double precision으로 둔다. 2는 섞어 쓰고, 끄면 single이다 |
| `GADGET2_HEADER` | GADGET-2 형식의 header를 읽는다 |

- **`GADGET2_HEADER`가 핵심이다.** MUSIC의 `gadget2` 출력은 256 byte짜리 옛 header를 쓴다. GADGET-4의 header는 그것과 다르므로 이 option 없이 읽으면 header가 맞지 않는다는 오류로 멈춘다. 저장소의 `G2-lcdm-gas`, `G2-cluster`, `SantaBarbara-PSPH-64` 예제가 이 option과 `ICFormat 1`의 조합으로 옛 형식의 IC를 읽는다.
- **`NTYPES`는 2다.** MUSIC은 DMO의 입자를 type 1에 넣는다. type 0과 1이 있어야 하므로 2가 가장 작은 값이다.
- **`PMGRID`에는 정해진 규칙이 없다.** 저장소의 예제는 입자 grid의 3배를 쓰고(입자 $$128^3$$개에 384), GADGET-4 논문의 scaling test는 2배를 썼다. 위에서는 2배로 잡았다. mesh의 memory는 값의 세제곱으로 늘어난다.
- **TreePM이라는 option은 따로 없다.** `PMGRID`를 적는 것이 TreePM을 켜는 것이다.

baryon을 넣은 IC를 non-radiative로 돌릴 때는 option을 바꿀 것이 없다. gas 입자가 type 0으로 들어 있으면 code가 SPH를 적용한다. 지켜야 할 것은 위에서 말한 대로 `INITIAL_CONDITIONS_CONTAIN_ENTROPY`를 켜지 않는 것 하나다. 그 위에 얹을 수 있는 것은 다음과 같다.

| option | 뜻 |
|---|---|
| `PRESSURE_ENTROPY_SPH` | pressure-entropy 꼴의 SPH. 기본은 density-entropy 꼴이다 |
| `WENDLAND_C2_KERNEL` 등 | kernel을 바꾼다. 기본은 cubic spline이다 |
| `COOLING` | primordial gas의 radiative cooling과 UV background. metal line은 없다 |
| `STARFORMATION` | Springel과 Hernquist의 multi-phase model |
| `FOF`, `SUBFIND` | snapshot을 쓸 때마다 halo와 subhalo를 찾는다 |
| `GENERATE_GAS_IN_ICS` | DMO의 IC를 읽으면서 입자를 dark matter와 gas로 쪼갠다 |

마지막 option은 IC 3편과 이어진다. 이것을 켜면 DMO의 IC 하나로 hydro simulation을 시작할 수 있지만, 두 fluid가 같은 transfer function을 갖게 된다. manual도 이것을 거친 근사라고 적었다. IC 3편에서 본 baryon과 dark matter의 차이를 살리려면 MUSIC에서 `baryons = yes`로 만든 IC를 읽어야 한다.

## Parameter file

실행할 때 읽는 설정은 parameter file에 있다. 한 줄에 keyword 하나와 값 하나를 적고, `%`나 `#`으로 시작하는 줄은 무시된다. 규칙이 엄격하다. code가 아는 keyword는 정확히 한 번씩 모두 나와야 한다. `src/io/parameters.cc`가 내는 오류가 셋이다.

```text
Error in file %s:   Tag '%s' multiply defined.
Error in file %s:   Tag '%s' not allowed
Error. I miss a value for tag '%s' in parameter file '%s'.
```

"code가 아는 keyword"는 `Config.sh`에 따라 달라진다. 예를 들어 `NSample`이나 `Sigma8` 같은 keyword는 `NGENIC`을 켰을 때만 등록된다. 예제의 parameter file을 다른 `Config.sh`와 함께 쓰면 둘째 오류가 나는 이유다. 어떤 keyword가 등록되는지는 `src/data/allvars.cc`의 `register_parameters()`에 있다.

위의 DMO 설정에서 등록되는 keyword는 47개다. 전부 적은 예시가 다음이다. 정확도에 관한 값은 `examples/DM-L50-N128/param.txt`의 것을 따랐다.

```text
% param.txt (DMO, 예시)
InitCondFile                      ./ics_dmo.dat
OutputDir                         ./output
SnapshotFileBase                  snapshot
OutputListFilename                outputs.txt

ICFormat                          1
SnapFormat                        3
NumFilesPerSnapshot               1
MaxFilesWithConcurrentIO          1

TimeLimitCPU                      86400
CpuTimeBetRestartFile             7200
MaxMemSize                        3000

TimeBegin                         0.02
TimeMax                           1.0
ComovingIntegrationOn             1

Omega0                            0.315
OmegaLambda                       0.685
OmegaBaryon                       0.0493
HubbleParam                       0.674
Hubble                            100.0
BoxSize                           100.0

OutputListOn                      1
TimeBetSnapshot                   0.0
TimeOfFirstSnapshot               0.0
TimeBetStatistics                 0.01

ErrTolIntAccuracy                 0.01
CourantFac                        0.3
MaxSizeTimestep                   0.005
MinSizeTimestep                   0.0

TypeOfOpeningCriterion            1
ErrTolTheta                       0.75
ErrTolThetaMax                    1.0
ErrTolForceAcc                    0.002
TopNodeFactor                     3.0
ActivePartFracForNewDomainDecomp  0.01

UnitLength_in_cm                  3.085678e24
UnitMass_in_g                     1.989e43
UnitVelocity_in_cm_per_s          1e5
GravityConstantInternal           0

SofteningComovingClass0           0.01
SofteningMaxPhysClass0            0.01
SofteningClassOfPartType0         0
SofteningClassOfPartType1         0

DesNumNgb                         64
MaxNumNgbDeviation                1
ArtBulkViscConst                  1.0
MinEgySpec                        0
InitGasTemp                       0
```

마지막 다섯 줄은 SPH의 것인데 gas가 없어도 적어야 한다. 저장소의 DMO 예제도 그렇게 한다. 묶음별로 본다.

### 파일과 형식

- `ICFormat 1`은 GADGET-1/2/3의 binary 형식이다. MUSIC의 `format = gadget2`가 이것이다. 2는 block마다 이름표가 붙은 변형이고 3은 HDF5다.
- `SnapFormat 3`은 snapshot을 HDF5로 쓰라는 뜻이다. IC와 snapshot의 형식은 달라도 된다. manual은 HDF5를 강하게 권한다.
- `OutputListOn 1`이면 snapshot을 쓸 시각을 `OutputListFilename`의 파일에서 읽는다. scale factor를 한 줄에 하나씩 적은 text 파일이다.
- `MaxMemSize`는 MPI rank 하나가 쓸 수 있는 memory의 한계이고 단위는 MB다. node의 memory를 rank 수로 나눈 것보다 조금 작게 잡는다.
- `TimeLimitCPU`는 초 단위의 wall-clock 한계다. 이 값의 85%가 지나면 code가 restart file을 쓰고 스스로 멈춘다. job scheduler의 시간 제한과 같게 두면 된다.

### 시각과 cosmology

`TimeBegin`은 scale factor다. IC를 $$z = 49$$에서 만들었으므로 다음과 같다.

$$
a_{\rm begin} = \frac{1}{1 + z_{\rm start}} = \frac{1}{50} = 0.02
\tag{1}
$$

GADGET은 IC 파일의 header에 적힌 시각을 무시하고 이 값을 쓴다. MUSIC의 `zstart`와 어긋나면 code는 아무 말 없이 틀린 시각에서 시작한다. `Omega0`, `OmegaLambda`, `HubbleParam`, `BoxSize`도 같은 이유로 MUSIC의 설정과 손으로 맞춘다.

code는 시작할 때 한 가지를 검사해 준다. periodic box이면 입자의 질량을 모두 더해서 density parameter를 계산하고 `Omega0`와 견준다.

$$
\Omega = \frac{\sum_i m_i}{\rho_c\,L^3}, \qquad \left\lvert \Omega - \Omega_0 \right\rvert \le 0.01
\tag{2}
$$

이 조건을 넘으면 `init.cc`의 `check_omega()`가 질량이 그만큼의 Ω밖에 안 된다는 말과 함께 run을 멈춘다. 단위를 잘못 맞췄을 때 대부분 여기서 걸린다. DMO의 IC가 total matter를 입자에 실었다는 것, 곧 IC 3편에서 강조한 것이 여기서도 필요하다. 입자에 $$\Omega_m - \Omega_b$$만 실은 IC는 이 검사를 통과하지 못한다.

### 단위

GADGET은 단위 셋을 받는다. 길이, 질량, 속도다. 위의 값은 차례로 $$1\,h^{-1}\,\mathrm{Mpc}$$, $$10^{10}\,h^{-1}M_\odot$$, $$1\ \mathrm{km\,s^{-1}}$$이다. MUSIC의 GADGET-2 plugin이 기본으로 쓰는 단위가 이것이어서 그렇게 맞췄다. GADGET 쪽의 예제는 길이를 kpc로 두는 일이 많으니 다른 사람의 parameter file을 가져올 때는 `UnitLength_in_cm`부터 본다.

나머지 단위는 이 셋에서 나온다. 시간의 단위는 길이를 속도로 나눈 것이다.

$$
t_{\rm unit} = \frac{l_{\rm unit}}{v_{\rm unit}} = \frac{3.086 \times 10^{24}\ \mathrm{cm}}{10^{5}\ \mathrm{cm\,s^{-1}}} = 978\ h^{-1}\,\mathrm{Gyr}
\tag{3}
$$

gravitational constant는 `GravityConstantInternal`을 0으로 두면 code가 계산한다.

$$
G_{\rm int} = G\,\frac{m_{\rm unit}}{l_{\rm unit}\,v_{\rm unit}^2} \approx 43.0
\tag{4}
$$

길이를 kpc로 두면 이 값이 43007이 된다. `Hubble`은 이 단위로 쓴 Hubble constant이고 $$100\,h\ \mathrm{km\,s^{-1}\,Mpc^{-1}}$$이 그대로 100이다. kpc 단위에서는 0.1이다. 이 둘로 critical density를 계산하면 IC 3편에 나온 MUSIC의 `rhoc`와 같은 숫자가 나온다.

$$
\rho_c = \frac{3 H^2}{8 \pi G_{\rm int}} = \frac{3 \times 100^2}{8 \pi \times 43.0} = 27.75
\tag{5}
$$

단위는 $$10^{10}\,h^2 M_\odot\,\mathrm{Mpc}^{-3}$$이다. `HubbleParam`은 $$h$$의 값인데, gravity만 있는 simulation에서는 계산에 들어가지 않는다. 위의 단위가 모두 $$h$$를 품고 있기 때문이다. cooling처럼 물리 단위가 필요한 계산에서만 쓰인다.

### 속도의 약속

IC 파일의 속도는 peculiar velocity가 아니다. GADGET의 약속은 peculiar velocity $$\boldsymbol{v}$$를 $$\sqrt{a}$$로 나눈 것을 파일에 적는 것이다. 2편의 식 (42)가 이것이었다.

$$
\boldsymbol{u} = \frac{\boldsymbol{v}}{\sqrt{a}}
\tag{6}
$$

code는 이것을 읽어서 안에서 쓰는 변수로 바꾼다. `init.cc`에 그 줄이 있다.

```cpp
double afac = sqrt(All.Time) * All.Time;
...
Sp.P[i].Vel[j] *= afac; /* for dm/gas particles, p = a^2 xdot */
```

comoving 좌표를 $$\boldsymbol{x}$$라고 하면 $$\boldsymbol{v} = a \dot{\boldsymbol{x}}$$이므로, code 안의 `Vel`은 다음 양이다.

$$
\boldsymbol{p} = a^{3/2}\,\boldsymbol{u} = a\,\boldsymbol{v} = a^2\,\dot{\boldsymbol{x}}
\tag{7}
$$

질량을 뺀 canonical momentum이다. source code에서 `Vel`이라는 이름을 보고 속도라고 읽으면 틀린다. snapshot을 쓸 때는 다시 식 (6)의 꼴로 바꿔서 쓴다. snapshot에서 peculiar velocity를 얻으려면 $$\sqrt{a}$$를 곱해야 한다.

### Softening

softening length는 class별로 적고, 입자의 type마다 어느 class를 쓸지를 `SofteningClassOfPartType`으로 정한다. 값이 둘인 것은 comoving 값과 physical 값의 상한을 따로 주기 때문이다. code가 쓰는 comoving softening은 다음과 같다.

$$
\epsilon_{\rm com}(a) = \min\!\left( \epsilon_{\rm com},\ \frac{\epsilon_{\rm phys}^{\max}}{a} \right)
\tag{8}
$$

둘을 같게 두면 끝까지 comoving으로 고정된다. 값은 Plummer softening에 해당하는 길이이고, 힘은 $$2.8\,\epsilon$$ 밖에서 정확히 Newton의 것이 된다.

얼마로 잡을지에 대해 manual이 주는 규칙은 없다. 흔히 입자 사이의 평균 간격의 몇십 분의 일로 잡는다. 위의 설정에서 평균 간격은 다음과 같다.

$$
\bar{d} = \frac{L}{N} = \frac{100}{256} = 0.39\ h^{-1}\,\mathrm{Mpc}
\tag{9}
$$

저장소의 `DM-L50-N128`은 간격이 이것과 똑같고 softening을 $$0.01\,h^{-1}\,\mathrm{Mpc}$$로 두었다. 간격의 1/39이다. 위의 예시는 그 값을 그대로 가져왔다.

### 정확도

timestep의 크기는 `ErrTolIntAccuracy`가 정한다. 아래 식의 $$\eta$$이고, $$\boldsymbol{g}$$는 입자가 받는 acceleration이다. softening length만큼 움직이는 동안 속도가 크게 바뀌지 않게 하는 조건이다.

$$
\Delta t = \sqrt{\frac{2\,\eta\,\epsilon}{\lvert \boldsymbol{g} \rvert}}
\tag{10}
$$

나머지는 다음과 같다.

- `MaxSizeTimestep`은 timestep의 상한이고 $$\ln a$$로 잰다. manual은 0.01쯤이면 대부분의 cosmological run에 충분하다고 한다.
- `TypeOfOpeningCriterion 1`은 tree의 node를 열지 말지를 force error의 추정으로 정하는 방식이다. `ErrTolForceAcc`가 그 허용치다. 0은 각도만 보는 방식이고 `ErrTolTheta`를 쓴다.
- `ActivePartFracForNewDomainDecomp`는 움직이는 입자가 전체의 이 비율을 넘는 step에서만 domain decomposition을 새로 하라는 뜻이다.

baryon을 넣은 run에서는 SPH의 값이 실제로 쓰인다. `DesNumNgb`는 kernel 안에 들어오는 neighbour의 수, `ArtBulkViscConst`는 artificial viscosity의 세기, `CourantFac`는 gas의 timestep에 붙는 계수다. `InitGasTemp`는 IC의 gas 온도가 0일 때만 쓰인다. MUSIC은 온도를 계산해서 넣어 주므로 0으로 두면 된다.

## 실행

`Gadget4`는 parameter file을 인자로 받는다. manual의 예를 그대로 옮긴다.

```bash
mpirun -np 32 ./Gadget4 param.txt
```

둘째 인자가 무엇을 할지를 정한다. 적지 않으면 0이다.

| 값 | 하는 일 |
|---|---|
| 0 | IC를 읽고 시작한다 |
| 1 | restart file을 읽고 이어서 돈다 |
| 2 | snapshot에서 다시 시작한다. 셋째 인자가 snapshot의 번호다 |
| 3 | 이미 있는 snapshot에 FOF와 SUBFIND를 돌린다 |
| 4 | snapshot의 matter power spectrum을 잰다 |
| 5 | snapshot을 다른 형식으로 바꾼다 |
| 6 | IC를 만들고 끝낸다. `NGENIC`이 필요하다 |

7부터 11까지는 merger tree와 lightcone의 후처리다.

- **이어서 돌릴 때는 1을 잊지 않는다.** `mpirun -np 32 ./Gadget4 param.txt 1`이다. 1을 빼면 처음부터 다시 시작한다. restart file은 `OutputDir`의 `restartfiles/` 아래에 있고, rank 수를 바꾸면 읽지 못한다.
- **멈추고 싶으면 `stop`이라는 파일을 만든다.** `OutputDir`에 그 이름의 빈 파일을 만들면 code가 지금의 step을 마치고 restart file을 쓴 뒤 끝난다. job을 그냥 죽이는 것보다 낫다.
- **node를 여러 개 쓰면 node마다 rank가 둘 이상이어야 한다.** 이유는 아래의 MPI 절에 있다.

run이 도는 동안 `OutputDir`에 log 파일이 쌓인다.

| 파일 | 내용 |
|---|---|
| `info.txt` | timestep의 목록. `tail info.txt`로 어디까지 갔는지 본다 |
| `cpu.txt` | code의 부분별로 쓴 시간 |
| `timebins.txt` | 입자가 timestep 크기별로 어떻게 나뉘어 있는지 |
| `domain.txt`, `balance.txt` | domain decomposition과 rank 사이의 부하 |
| `memory.txt` | memory를 가장 많이 썼을 때의 내역 |
| `energy.txt` | `TimeBetStatistics`마다의 energy |
| `parameters-usedvalues` | code가 실제로 읽은 parameter의 값 |

snapshot은 `snapshot_000.hdf5`처럼 번호가 붙는다. 저장소의 `DM-L50-N128`은 입자 사이의 간격과 softening이 위의 설정과 같은 DMO 예제다. 처음에는 그것을 그대로 돌려서 build가 제대로 되었는지부터 확인하는 것이 좋다. 그 예제는 IC를 스스로 만들기 때문에 다른 파일이 필요 없다. rank의 수는 예시다.

```bash
make -j 8 DIR=examples/DM-L50-N128
cd examples/DM-L50-N128
mpirun -np 8 ./Gadget4 param.txt
```

## Source code의 구조

여기서부터는 실행 파일의 안쪽이다. GADGET-4는 C++11로 쓰였고 `src/` 아래에 기능별 directory가 26개 있다.

| directory | 하는 일 | 대표 파일 |
|---|---|---|
| `main/` | 시작, 초기화, main loop | `main.cc`, `begrun.cc`, `init.cc`, `run.cc`, `simulation.h` |
| `data/` | 전역 변수, 입자의 자료 구조, memory 관리 | `allvars.h`, `particle_data.h`, `simparticles.h`, `dtypes.h`, `constants.h` |
| `domain/` | domain decomposition | `domain.cc`, `domain_balance.cc`, `domain_exchange.cc` |
| `sort/` | Peano-Hilbert key와 병렬 sort | `peano.cc` |
| `tree/` | oct-tree의 기반 class | `tree.cc` |
| `gravtree/` | gravity용 tree와 tree walk | `gravtree_build.cc`, `gwalk.cc` |
| `gravity/` | gravity 계산을 이끄는 함수, Ewald 보정 | `gravity.cc`, `ewald.cc` |
| `pm/` | particle mesh와 병렬 FFT | `pm_periodic.cc`, `pm_mpi_fft.cc` |
| `ngbtree/` | neighbour를 찾는 tree | `ngbtree_build.cc` |
| `sph/` | SPH의 density와 force | `density.cc`, `hydra.cc`, `kernel.h` |
| `time_integration/` | kick, drift, timestep | `kicks.cc`, `predict.cc`, `timestep.cc`, `driftfac.cc` |
| `io/` | snapshot, restart file, parameter file | `snap_io.cc`, `restart.cc`, `parameters.cc` |
| `mpi_utils/` | MPI 통신과 shared memory | `shared_mem_handler.cc`, `generic_comm.h` |
| `logs/`, `system/` | log 파일, 저수준 도구 | `logs.cc`, `system.cc` |
| `fmm/` | fast multipole method | `fmm.cc` |
| `fof/`, `subfind/`, `mergertree/` | halo, subhalo, merger tree | `fof.cc`, `subfind.cc` |
| `lightcone/` | lightcone 출력 | `lightcone.cc` |
| `ngenic/` | cosmological IC 생성 | `ngenic.cc`, `power.cc` |
| `cooling_sfr/` | cooling과 star formation | `cooling.cc`, `starformation.cc` |

`fmm/`부터 아래쪽은 해당 option을 켰을 때만 compile된다. 위쪽은 언제나 compile되고, 그 안의 기능은 `#ifdef`로 켜고 끈다. 표에 없는 넷은 version 정보(`gitversion/`), debug용 checksum(`debug_md5/`), 그리고 밖에서 가져온 header인 `vectorclass/`와 `half/`다.

### main에서 run까지

`main()`은 `src/main/main.cc`에 있다. 군더더기를 빼면 다음이 전부다.

```cpp
int main(int argc, char **argv)
{
  MPI_Init(&argc, &argv);
  ...
  /* creating main simulation object, holding all the data and objects of our simulation */
  sim Sim{Shmem.SimulationComm};
  ...
  /* set-up run based on parameterfile */
  Sim.begrun1(argv[1]);

  if(All.RestartFlag == RST_RESUME)
    {
      restart Restart{Sim.Communicator};
      Restart.load(&Sim);
      ...
    }
  else
    {
      ...
      snap_io Snap(&Sim.Sp, Sim.Communicator, All.ICFormat); /* get an I/O object */
      Snap.read_ic(fname);
      ...
      Sim.init(restartSnapNum);
    }

  Sim.begrun2();

  Sim.run(); /* main simulation loop */

  Sim.endrun(); /* clean up & finalize MPI */

  return 0;
}
```

순서대로 읽는다.

1. MPI를 시작하고 rank를 계산용과 통신용으로 나눈다. 아래의 MPI 절에서 다시 본다.
2. `sim`이라는 class의 object를 하나 만든다. simulation의 모든 자료가 이 안에 있다.
3. `begrun1()`이 parameter file을 읽는다. rank 0이 읽어서 나머지에게 보내고, memory 관리자를 `MaxMemSize`로 초기화한다.
4. 둘째 인자에 따라 restart file을 읽거나 IC를 읽는다. 후처리용 값(3 이상)은 이 사이에서 제 일을 하고 `endrun()`으로 끝난다.
5. `init()`이 IC를 simulation이 쓸 수 있는 꼴로 바꾼다. 식 (7)의 속도 변환, 식 (2)의 질량 검사, 첫 domain decomposition, gas의 smoothing length 계산이 여기에 있다.
6. `run()`이 main loop다.

GADGET-2를 읽어 본 사람에게 가장 낯선 것은 2번이다. GADGET-2에서는 모든 것이 전역 변수였다. GADGET-4에서는 `sim`이 부품을 member로 갖는다. `src/main/simulation.h`의 앞부분이다.

```cpp
class sim : public pinning, public test_io_bandwidth
{
 public:
  sim(MPI_Comm comm) : setcomm(comm), test_io_bandwidth(comm) {}

  simparticles Sp{Communicator}; /* stores all the simulation particles of the simulation */

  domain<simparticles> Domain{Communicator, &Sp}; /* get an instance of a domain decomposition, operating on Sp */

#ifdef FMM
  fmm GravTree; /* get an instance of a gravitational tree */
#else
  gwalk GravTree; /* get an instance of a gravitational tree */
#endif

  sph NgbTree; /* get an instance of a neighbour search tree */

#ifdef PMGRID
  pm PM{Communicator};
#endif
```

| member | class | 하는 일 |
|---|---|---|
| `Sp` | `simparticles` | 입자 전부 |
| `Domain` | `domain<simparticles>` | 입자를 rank에 나누는 일 |
| `GravTree` | `gwalk` 또는 `fmm` | gravity tree. `FMM` option이 class를 바꾼다 |
| `NgbTree` | `sph` | neighbour tree와 SPH 계산 |
| `PM` | `pm` | particle mesh. `PMGRID`가 있을 때만 존재한다 |

`Config.sh`의 option이 `#ifdef`로 class의 member를 넣고 빼는 것이 여기서 보인다. 전역 object도 몇 개 남아 있다. `main.cc`의 맨 위에서 만드는 `All`(parameter 전부), `Logs`, `Mem`, `Shmem` 등이다. source code 어디에서나 보이는 `All.Time`이나 `All.BoxSize`가 이 `All`이다.

tree는 상속으로 묶여 있다. `tree.cc`의 template class 하나가 oct-tree를 만들고 다른 rank의 node를 가져오는 일을 맡고, gravity tree(`gravtree`), neighbour tree(`ngbtree`), FOF의 tree(`foftree`)가 그것을 물려받는다. `gwalk`와 `fmm`은 다시 `gravtree`를 물려받아서 tree를 훑는 방법만 달리한다.

### 입자의 자료 구조

입자 하나는 `src/data/particle_data.h`의 struct다. 앞부분만 옮긴다.

```cpp
struct particle_data
{
  MyIntPosType IntPos[3];    /**< particle position at its current time, stored as an integer type */
  MyFloat Vel[3];            /**< particle velocity at its current time */
  vector<MyFloat> GravAccel; /**< particle acceleration due to gravity */
#if defined(PMGRID) && defined(PERIODIC) && !defined(TREEPM_NOTIMESPLIT)
  MyFloat GravPM[3]; /**< particle acceleration due to long-range PM gravity force */
#endif

  copyable_atomic<integertime> Ti_Current; /**< current time on integer timeline */
```

- **위치가 정수다.** `IntPos`는 box의 한 변을 $$2^{32}$$이나 $$2^{64}$$으로 나눈 눈금 위의 정수다. `DOUBLEPRECISION=1`이면 64 bit가 기본이다.
- `Vel`은 식 (7)의 $$\boldsymbol{p}$$다.
- `GravPM`은 TreePM에서 long-range force를 따로 담아 두는 자리이고 option에 따라 없어진다.
- `Ti_Current`는 이 입자의 위치가 어느 시각의 것인지를 적는다. 입자마다 timestep이 다르기 때문에 필요하다.
- `MyFloat`와 `MyDouble`은 `DOUBLEPRECISION`에 따라 `float`나 `double`이 되는 type이고 `dtypes.h`에 있다.

위치를 정수로 두는 까닭은 GADGET-4 논문에 있다. 좌표는 box 안에 갇혀 있으므로 floating point의 exponent가 낭비이고, box의 끝으로 갈수록 정밀도가 떨어진다. 정수는 box 어디에서나 눈금이 같다. 32 bit일 때 눈금의 크기는 다음과 같다.

$$
\Delta x = \frac{L}{2^{32}} = \frac{100\ h^{-1}\,\mathrm{Mpc}}{4.29 \times 10^{9}} = 0.023\ h^{-1}\,\mathrm{pc}
\tag{11}
$$

single precision의 float는 상대 정밀도가 $$10^{-7}$$쯤이므로 같은 32 bit로 수백 배 곱다. periodic boundary도 거저 얻는다. 부호 없는 정수는 넘치면 저절로 반대쪽으로 돌아오고, 두 위치의 차이를 부호 있는 정수로 읽으면 가장 가까운 image까지의 거리가 된다. 논문이 든 예는 1 byte짜리 좌표다. 200과 30의 차이는 170인데, 이것을 부호 있는 수로 읽으면 −86이다. 256짜리 box에서 가장 가까운 거리다.

gas 입자는 자료가 더 있다. `sph_particle_data.h`의 struct가 smoothing length, density, pressure, entropy 같은 것을 갖는다. 둘을 담는 것이 `simparticles`다.

```cpp
particle_data *P; /*!< holds particle data on local processor */
sph_particle_data *SphP; /*!< holds SPH particle data on local processor */
```

gas 입자는 배열의 앞쪽 `NumGas`개이고 `P[i]`와 `SphP[i]`가 같은 입자다. source code에 수없이 나오는 `Sp.P[i]`가 이것이다.

### Main loop

`sim::run()`은 `src/main/run.cc`에 있다. option에 딸린 줄을 빼고 옮긴다.

```cpp
void sim::run(void)
{
  while(1) /* main loop over synchronization points */
    {
      /* determine the next synchronization time at which we have active particles */
      integertime ti_next_kick_global = Sp.find_next_sync_point();

      All.Ti_Current = ti_next_kick_global;
      All.Time       = All.get_absolutetime_from_integertime(All.Ti_Current);
      ...
      /* mark the timebins that are active on this step */
      Sp.mark_active_timebins();
      ...
      /* for sufficiently large steps, carry out a new domain decomposition */
      if(All.HighestActiveTimeBin >= All.SmallestTimeBinWithDomainDecomposition)
        {
          ...
          Sp.drift_all_particles();
          ...
          Domain.domain_decomposition(STANDARD);
          ...
        }

      NgbTree.compute_densities();
      ...
      do_hydro_step_second_half();

      /* this does the closing gravity half-step for the timebins that end at the current synchronization point */
      do_gravity_step_second_half();
      ...
      create_snapshot_if_desired();

      if(All.Ti_Current >= TIMEBASE || All.Time > All.TimeMax) /* did we reached the final time? */
        {
          ...
          break;
        }

      /* kicks particles by half a gravity step */
      find_timesteps_and_do_gravity_step_first_half();

      find_hydro_timesteps();

      do_hydro_step_first_half();
      ...
      /* Check whether we should write a restart file */
      if(check_for_interruption_of_run())
        return;
    }
  ...
}
```

이 loop를 읽으려면 두 가지를 알아야 한다.

**하나는 시간이 정수라는 것이다.** simulation의 전체 구간을 $$2^{29}$$칸으로 나눈다. cosmological run에서는 $$\ln a$$를 고르게 나눈다. `init.cc`가 한 칸의 크기를 정한다.

$$
\delta = \frac{\ln a_{\max} - \ln a_{\rm begin}}{2^{29}} = \frac{\ln 50}{2^{29}} = 7.3 \times 10^{-9}
\tag{12}
$$

입자의 timestep은 이 칸의 $$2^n$$배만 허용된다. $$n$$이 그 입자의 timebin이다. 식 (10)이 준 값을 그보다 작은 가장 가까운 $$2^n$$으로 내린다. 이렇게 하면 timestep이 다른 입자들이 주기적으로 같은 시각에 만난다. 그 시각이 synchronization point이고, loop의 한 바퀴는 한 synchronization point에서 일어나는 일이다. dense한 곳의 입자는 작은 timebin에서 자주 움직이고, void의 입자는 큰 timebin에서 가끔 움직인다.

**다른 하나는 kick-drift-kick이다.** GADGET의 적분은 leapfrog다. 한 step은 momentum을 반 step 밀고(kick), 위치를 한 step 옮기고(drift), 새 위치에서 force를 구해서 momentum을 나머지 반 step 미는 것이다. loop는 synchronization point에서 시작하므로 순서가 한 칸 밀려 있다. 한 바퀴 안에서는 지금 끝나는 step의 **둘째** 반 kick이 먼저 오고, 새로 시작하는 step의 **첫째** 반 kick이 뒤에 온다. 함수의 이름이 `second_half`, `first_half`의 순서로 나오는 이유다.

한 바퀴를 순서대로 적으면 다음과 같다.

1. `find_next_sync_point()`가 다음 synchronization point를 찾는다. 입자가 들어 있는 timebin마다 다음 kick의 시각을 구해서 가장 이른 것을 고른다. (`predict.cc`)
2. 이 시각에 step이 끝나는 timebin을 표시하고, 거기에 속한 입자의 목록을 만든다. 이 입자들이 active particle이다.
3. active particle이 충분히 많은 step이면 모든 입자를 지금 시각으로 drift하고 domain decomposition을 새로 한다. (`domain.cc`)
4. gas의 density와 smoothing length를 구한다. (`density.cc`)
5. hydro force로 둘째 반 kick을 한다. (`kicks.cc`, `hydra.cc`)
6. gravity를 계산하고 둘째 반 kick을 한다. gravity 계산은 tree를 만들고, 훑고, 지우는 것이다. PM step이면 long-range force도 구한다. (`kicks.cc`, `gravity.cc`, `gwalk.cc`, `pm_periodic.cc`)
7. cooling과 star formation이 켜져 있으면 여기서 한다.
8. snapshot을 쓸 시각이면 쓴다. `FOF`가 켜져 있으면 쓰기 직전에 group finder를 돌린다. (`run.cc`, `snap_io.cc`)
9. 끝 시각이면 빠져나간다.
10. active particle의 새 timestep을 정하고 첫째 반 kick을 한다. (`kicks.cc`, `timestep.cc`)
11. gas의 timestep을 정하고 hydro force로 첫째 반 kick을 한다.
12. `stop` 파일이 있는지, 시간 제한에 가까운지, restart file을 쓸 때인지 본다.

kick은 한 줄이다. `kicks.cc`에서 옮긴다.

```cpp
Sp.P[target].Vel[j] += Sp.P[target].GravAccel[j] * dt_gravkick;
```

drift도 한 줄이고 `predict.cc`에 있다. 정수 좌표에 정수로 바꾼 변위를 더한다.

```cpp
posdiff[j] = P->Vel[j] * dt_drift;
...
P->IntPos[j] += delta[j];
```

`dt_gravkick`과 `dt_drift`는 단순한 시간 간격이 아니다. 팽창하는 우주에서 식 (7)의 변수로 운동 방정식을 쓰면 kick과 drift에 scale factor의 거듭제곱이 붙고, 그것을 step의 구간에서 적분한 값이 들어간다. `driftfac.cc`가 이 적분을 미리 표로 만들어 두고 `get_gravkick_factor()`와 `get_drift_factor()`가 표에서 읽는다. [Friedmann equation의 application 편]({% post_url 2026-12-26-friedmann-application %})에 나온 $$H(a)$$가 code에서 쓰이는 자리가 여기다.

### Gravity를 푸는 방법

6번의 gravity 계산이 run의 시간 대부분을 쓴다. `PMGRID`를 켜면 force를 둘로 나눈다.

- **long-range**는 mesh에서 푼다. 입자를 mesh에 담아서 density를 만들고, FFT로 Poisson equation을 풀고, force를 다시 입자 자리로 내린다. [IC 1편]({% post_url 2026-12-26-ic-gaussian-random-field %})과 [2편]({% post_url 2026-12-26-ic-lagrangian-perturbation %})에서 IC를 만들 때 한 일과 같은 계산이다. `pm_periodic.cc`가 한다.
- **short-range**는 tree로 푼다. 먼 입자들을 node 하나로 묶어서 multipole expansion으로 대신한다. `gravtree_build.cc`가 tree를 만들고 `gwalk.cc`가 훑는다.

둘을 가르는 scale이 `ASMTH`이고 기본값은 mesh cell의 1.25배다. `FMM`을 켜면 short-range를 tree 대신 fast multipole method로 푼다. node와 입자 사이가 아니라 node와 node 사이의 상호작용을 계산하는 방법이고, momentum이 보존된다는 장점이 있다.

### MPI와 shared memory

domain decomposition은 Peano-Hilbert curve를 쓴다. 3차원의 box를 한 줄의 곡선으로 훑으면서 입자에 번호(key)를 매기고, 그 줄을 토막 내서 rank에 나눠 준다. 곡선 위에서 가까운 입자는 공간에서도 가까우므로 토막 하나가 공간의 한 덩어리가 된다. 정수 좌표에서 key를 만드는 일은 bit를 섞는 것뿐이라 오차가 없다. `domain_toplevel.cc`가 key를 계산하고, `domain_balance.cc`가 부하가 고르게 되도록 토막을 나누고, `domain_exchange.cc`가 입자를 실제로 옮긴다.

GADGET-4의 병렬화에서 특이한 것은 shared memory다. `main()`의 앞부분이 같은 node에 있는 rank를 찾아서 묶는다.

```cpp
MPI_Comm_split_type(MPI_COMM_WORLD, MPI_COMM_TYPE_SHARED, 0, MPI_INFO_NULL, &Shmem.SharedMemComm);
```

같은 node의 rank끼리는 서로의 자료를 MPI message 없이 memory에서 바로 읽는다. 다른 node의 자료는 그 node에 요청해야 하는데, 계산하느라 바쁜 rank는 요청에 바로 답하지 못한다. 그래서 node마다 rank 하나를 떼어서 요청에 답하는 일만 시킨다. `main.cc`에서 그 rank는 다음 함수로 들어가서 나오지 않는다.

```cpp
Shmem.shared_memory_handler();  // note: this call will not return
```

node를 여러 개 쓸 때 node마다 rank가 둘 이상이어야 하는 이유가 이것이다. manual의 예로는 40 core짜리 node 둘에 rank 80개를 띄우면 78개가 계산을 한다. node가 하나이면 떼어 놓는 rank가 없다. thread는 쓰지 않는다. GADGET-4 논문은 MPI와 OpenMP를 섞는 대신 이 방식을 택했다고 적었고, `Makefile.comp.gcc`에도 `-fopenmp`가 없다. core 하나에 rank 하나를 띄운다.

### 어디를 읽을 것인가

source code를 처음 읽는다면 다음 순서가 수월하다.

1. `main/main.cc`와 `main/run.cc`. 위에서 본 두 함수다.
2. `main/simulation.h`. 부품의 목록이다.
3. `data/particle_data.h`와 `data/dtypes.h`. 입자가 무엇을 갖고 있는지다.
4. `time_integration/kicks.cc`. kick이 일어나는 자리이고 gravity 계산을 부르는 자리다.
5. `gravity/gravity.cc`. tree와 PM을 어떤 순서로 부르는지다.
6. 그다음은 관심에 따라 `gravtree/`, `pm/`, `sph/`로 들어간다.

parameter를 하나 더하고 싶으면 `data/allvars.h`에 변수를 넣고 `data/allvars.cc`의 `register_parameters()`에 한 줄을 더한다. option을 하나 더하고 싶으면 `Template-Config.sh`에 이름을 적는다. 둘 다 `documentation/`에 있는 manual의 원본에 설명까지 적어야 한다. 그러지 않으면 `check.py`가 build를 막는다.

## GADGET-2와 다른 점

GADGET-2를 써 본 사람을 위해 견주어 둔다. GADGET-2 쪽은 공식 user guide에서 확인한 것이다.

| | GADGET-2 | GADGET-4 |
|---|---|---|
| 언어 | ANSI C | C++11 |
| source의 배치 | `.c` 28개와 `.h` 3개가 한 directory에 | `src/` 아래 directory 26개 |
| 상태 | 전역 변수(`allvars.h`) | class `sim`의 member |
| compile-time option | `Makefile` 안의 줄을 주석으로 켜고 끈다 | `Config.sh` |
| system 설정 | `Makefile` 안의 `SYSTYPE` 블록 | `Makefile.systype`과 `buildsystem/` |
| FFTW | 2.x, MPI 판 | 3, 보통 판 |
| MPI | 1.0 이상 | 3.0 이상, shared memory |
| softening의 keyword | `SofteningHalo`, `SofteningGas` 등 | `SofteningComovingClass0` 등 |
| 실행 파일 | `Gadget2` | `Gadget4` |

단위와 IC의 약속은 그대로다. 식 (6)의 속도, header의 시각을 무시하는 것, internal energy의 단위가 모두 같다. GADGET-2용으로 만든 IC를 `GADGET2_HEADER` 하나로 읽을 수 있는 것은 그래서다. 반대로 GADGET-2를 지금 새로 설치하려면 FFTW 2.x를 MPI를 켜서 직접 build해야 한다. 그 version은 이제 package로 구하기 어려워서 이것이 가장 큰 걸림돌이다.

## 돌리기 전에 확인할 것

IC 3편의 끝에서 IC 쪽의 확인 목록을 적었다. 이것은 GADGET 쪽의 목록이다.

- **`GADGET2_HEADER`와 `ICFormat 1`.** MUSIC의 `gadget2` 출력을 읽는 조합이다.
- **`INITIAL_CONDITIONS_CONTAIN_ENTROPY`를 껐는가.** template에서 켜져 있다. gas가 있는 MUSIC의 IC에서는 꺼야 한다.
- **`UnitLength_in_cm`.** MUSIC의 기본은 Mpc이므로 `3.085678e24`다. kpc용 parameter file을 가져왔다면 `BoxSize`, `Hubble`, softening을 함께 고친다. 셋 다 길이의 단위를 품고 있다.
- **`TimeBegin`.** 식 (1)이다. header의 시각은 무시된다.
- **`Omega0`, `OmegaLambda`, `HubbleParam`, `BoxSize`.** MUSIC의 설정과 같아야 한다. 질량이 틀리면 식 (2)의 검사가 잡아 주지만 `OmegaLambda`는 잡아 주지 않는다.
- **`NTYPES`.** IC에 들어 있는 type의 가장 큰 번호보다 커야 한다.
- **`-march=native`.** compile한 곳과 돌리는 곳의 CPU가 같은가.
- **rank의 수.** node마다 둘 이상인가. 이어서 돌릴 때 처음과 같은가.

돌기 시작하면 표준 출력의 앞부분에 code가 읽은 parameter가 모두 찍힌다. 같은 내용이 `parameters-usedvalues`에도 남는다. 이것을 한 번 읽어 보는 것이 가장 싼 검사다.

## 정리

- build는 `Makefile.systype`에서 system을 고르고 `Config.sh`에서 option을 고른 뒤 `make`를 치는 것이다. gcc를 쓸 때의 compiler 설정은 `buildsystem/Makefile.comp.gcc`의 두 줄이고, 손이 가는 것은 library의 경로다.
- `Config.sh`의 option은 `gadgetconfig.h`의 macro가 되어 code를 넣고 뺀다. 실행 파일은 option마다 다르다.
- parameter file은 등록된 keyword가 정확히 한 번씩 나와야 하고, 등록되는 keyword는 option에 따라 달라진다.
- MUSIC의 IC는 `GADGET2_HEADER`와 `ICFormat 1`로 읽는다. 단위는 식 (3)과 식 (4), 속도는 식 (6)과 식 (7)의 약속을 따른다.
- 실행 파일은 `main()`에서 `sim` object 하나를 만들고 `run()`의 loop를 돈다. loop의 한 바퀴는 synchronization point 하나이고, 둘째 반 kick, snapshot, 첫째 반 kick의 순서다.
- 위치는 정수이고 시간도 정수다. 식 (11)과 식 (12)다.

## 참고 문서

- V. Springel, R. Pakmor, O. Zier, M. Reinecke, [Simulating cosmic structure formation with the GADGET-4 code](https://arxiv.org/abs/2010.03567), 2021
- GADGET-4의 [manual과 code](https://wwwmpa.mpa-garching.mpg.de/gadget4/), 저장소: [gitlab.mpcdf.mpg.de/vrs/gadget4](https://gitlab.mpcdf.mpg.de/vrs/gadget4)
- V. Springel, [The cosmological simulation code GADGET-2](https://arxiv.org/abs/astro-ph/0505010), 2005
- GADGET-2의 [code와 user guide](https://wwwmpa.mpa-garching.mpg.de/gadget/)
