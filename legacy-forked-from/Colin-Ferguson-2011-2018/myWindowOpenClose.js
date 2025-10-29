function OpenWindow(iMaxHeight, iMaxWidth,strTitle) {
var lWin;
  
var iHeight = window.screen.availHeight;
  
var iWidth = window.screen.availWidth;

if (iHeight > iMaxHeight) 
	 
  iHeight = iMaxHeight;
  
if (iWidth > iMaxWidth)
	  
  iWidth = iMaxWidth;
  
var strSpecs = "titlebar=1,menubar=1,scrollbars=1,resizable=1,toolbar=1";
strSpecs += ",height=" + iHeight + ",width=" + iWidth + 
 "";  
lWin = window.open("","_blank",strSpecs, true);

  

lWin.document.write("<HTML><HEAD>");
  
lWin.document.write("<TITLE>" + strTitle + "</TITLE>");
  
lWin.document.write("</HEAD><BODY>");
  
MakeStyle(lWin.document);
  if (document.frm1.ckbStatus.checked) {
   
    lWin.document.write("<FORM id=frmStatus name='frmStatus' action='' method=post>");
   
    lWin.document.write("Status: <INPUT type=text id=txtStatus size=50>");
  }
 
    lWin.document.write("</FORM><P>");
  return lWin;
} 
// OpenWindow




function CloseWindow(objWin) {
  
objWin.document.write("</BODY></HTML>");
  
objWin.document.close();
} 
