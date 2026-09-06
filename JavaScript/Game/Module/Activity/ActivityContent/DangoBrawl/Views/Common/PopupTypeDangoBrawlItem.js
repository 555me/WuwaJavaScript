"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PopupTypeDangoBrawlItem = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
CommonPopViewBehaviourBase_1 = require("../../../../../../Ui/Common/CommonPopViewBehaviourBase");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
class PopupTypeDangoBrawlItem extends CommonPopViewBehaviourBase_1.CommonPopViewBase
{
    GetAttachParent()
    {
        return this.GetItem(1)
    }
    GetCostParent()
    {
        return this.GetItem(3)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIButtonComponent], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIText]];
        this.BtnBindInfo = [[0;
this.OnClickMaskButton], [2;
this.OnClickCloseBtn]]
    }
    OnSetBackBtnShowState(e)
    {
        this.GetButton(2).RootUIComp.SetUIActive(e)
    }
    OnSetCloseBtnInteractive(e)
    {}
    OnSetHelpButtonActive(e)
    {}
    OnSetTitleByTextIdAndArg(e, ...t)
    {
        var i = !StringUtils_1.StringUtils.IsBlank(e);
        this.GetText(4).SetUIActive(i);
        this.GetText(5).SetUIActive(i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), e, ...t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), e, ...t)
    }
    OnRefreshCost(e)
    {
        for (const t of e) t?.GetRootItem()?.SetUIParent(this.GetItem(3))
    }
    OnBeforeShow()
    {
        ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager(!1)?.SetIsPauseByView(!0, "PopupTypeDangoBrawlItem")
    }
    OnBeforeHide()
    {
        ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager(!1)?.SetIsPauseByView(!1, "PopupTypeDangoBrawlItem")
    }
}
exports.PopupTypeDangoBrawlItem = PopupTypeDangoBrawlItem;
//# sourceMappingURL=PopupTypeDangoBrawlItem.js.map
