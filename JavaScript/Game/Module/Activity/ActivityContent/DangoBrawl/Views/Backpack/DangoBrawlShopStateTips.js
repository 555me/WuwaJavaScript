"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlShopStateTips = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
class DangoBrawlShopStateTips extends UiViewBase_1.UiViewBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIText]]
    }
    OnBeforeShow()
    {
        this.LYS();
        this.PYS()
    }
    OnAfterShow()
    {
        this.CloseMe()
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlShopStateTipsClosed)
    }
    LYS()
    {
        var e = 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        this.GetItem(0)?.SetUIActive(e);
        this.GetItem(1)?.SetUIActive(!e)
    }
    PYS()
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData?.GetShopRound() ?? 0;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "DangoBrawlBattleUIText_026", e)
    }
}
exports.DangoBrawlShopStateTips = DangoBrawlShopStateTips;
//# sourceMappingURL=DangoBrawlShopStateTips.js.map
