; TakeFlow Tv - تصميم وتطوير محمد قندقلي
; 1.9.34 (v2289) — محمد: «التنزيل أحلى». المثبّت بلا أسئلة: كان يسأل مع كلّ تحديث «لمن يُثبَّت؟» ثمّ يطلب «إنهاء».
; electron-builder يقرأ هذا الملفّ وحده من مجلّد build. يُفحص بـmakensis قبل النشر (desktop/RELEASE-GITHUB.md).

; صفحة «لكلّ المستخدمين أم لي؟» لا تظهر: النسخة المثبّتة تبقى حيث هي (للجهاز كلّه أو للحساب)، والجهاز الجديد لحساب صاحبه بلا كلمة مرور المسؤول.
; نسختان معاً على الجهاز: الحال وحدها التي يبقى فيها السؤال، فلا نختار عنه.
!macro customInstallMode
  !ifndef BUILD_UNINSTALLER
    ${if} $hasPerMachineInstallation == "1"
    ${andif} $hasPerUserInstallation == "0"
      StrCpy $isForceMachineInstall "1"
    ${elseif} $hasPerMachineInstallation == "0"
      StrCpy $isForceCurrentInstall "1"
    ${endif}
  !endif
!macroend

; الصفحة الأخيرة: بعد تحديثٍ لا تظهر، ويُفتح البرنامج وحده. وفي أوّل تثبيت: جملةٌ واحدة وزرّ يفتحه.
!macro customFinishPage
  Function StartApp
    ${if} ${isUpdated}
      StrCpy $1 "--updated"
    ${else}
      StrCpy $1 ""
    ${endif}
    ${StdUtils.ExecShellAsUser} $0 "$launchLink" "open" "$1"
  FunctionEnd

  Function tfFinishPre
    ${if} ${isUpdated}
      HideWindow
      Call StartApp
      Quit
    ${endif}
  FunctionEnd

  !define MUI_PAGE_CUSTOMFUNCTION_PRE tfFinishPre
  !define MUI_FINISHPAGE_TITLE "TakeFlow TV صار على جهازك"
  !define MUI_FINISHPAGE_TEXT "اضغط «إنهاء» ليفتح البرنامج. التحديثات القادمة تنزل وحدها وأنت تعمل."
  !define MUI_FINISHPAGE_RUN
  !define MUI_FINISHPAGE_RUN_TEXT "افتح TakeFlow TV الآن"
  !define MUI_FINISHPAGE_RUN_FUNCTION "StartApp"
  !insertmacro MUI_PAGE_FINISH
!macroend
