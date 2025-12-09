@echo off
REM Quick static server using Python (Windows)
pushd %~dp0\dist
python -m http.server 5173
popd