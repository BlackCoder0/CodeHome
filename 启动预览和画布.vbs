Option Explicit
Dim shell, fs, root, script, command
Set shell = CreateObject("WScript.Shell")
Set fs = CreateObject("Scripting.FileSystemObject")
root = fs.GetParentFolderName(WScript.ScriptFullName)
script = fs.BuildPath(root, "scripts\preview-connect.ps1")
If Not fs.FileExists(script) Then
  MsgBox "Launcher script is missing. Keep this file in the project folder.", 16, "CodeHome"
  WScript.Quit 1
End If
command = "powershell.exe -NoLogo -NoProfile -STA -WindowStyle Hidden -ExecutionPolicy Bypass -Command " & Chr(34) & _
  "try { & ([scriptblock]::Create([IO.File]::ReadAllText('" & Replace(script, "'", "''") & "', [Text.Encoding]::UTF8))) -WorkspaceRoot '" & Replace(root, "'", "''") & "' } " & _
  "catch { Add-Type -AssemblyName System.Windows.Forms; [System.Windows.Forms.MessageBox]::Show($_.Exception.Message, 'CodeHome') | Out-Null }" & Chr(34)
shell.Run command, 0, False
