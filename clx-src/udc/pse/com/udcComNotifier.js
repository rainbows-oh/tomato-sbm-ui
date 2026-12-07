/*******************************************************************************
 * Business Category :
 * Screen ID : udcComNotifier.js
 * Screen Name : 
 * Created Date :  2026. 12. 7. 오후 2:23:21
 * Creator : chwec
 * Revision History
 *******************************************************************************
 * Date				Name				Description
 *******************************************************************************
 * 
 *******************************************************************************/

/*******************************************************************************
 * Common Module Area
 *******************************************************************************/
 var util = createCommonUtil();

/*******************************************************************************
 * Business Common Module Area
 *******************************************************************************/
exports.getText = getText;


/*******************************************************************************
 * Local Variable Declarations within File
 *******************************************************************************/


/*******************************************************************************
 * Onload and Submission Call Area
 * (Contains related events and submission calls, along with callback functions invoked upon screen loading.)
 *******************************************************************************/


/*******************************************************************************
 * Validation Check Area
 *******************************************************************************/


/*******************************************************************************
 * User-Defined JavaScript Functions
 *******************************************************************************/
/**
 * Returns the text to be displayed for the UDC control in the grid's view mode.
 */
function getText() {
	// TODO: Write code to return the text to be displayed in the grid's view mode.
	return "";
};

/*******************************************************************************
 * Automatically Generated Event JavaScript Functions
 * (Event functions are automatically displayed below when events are created.)
 *******************************************************************************/

/*
 * 닫기 버튼(btn2)에서 click 이벤트 발생 시 호출.
 * UDC 를 사용하는 화면에 close 이벤트를 알린다. (닫는 처리는 사용하는 화면에서 한다)
 */
function onBtn2Click(e) {
	app.dispatchEvent(new cpr.events.CUIEvent("close"));
}

