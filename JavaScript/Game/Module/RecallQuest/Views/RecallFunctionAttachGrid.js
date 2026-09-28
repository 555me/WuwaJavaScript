"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallFunctionAttachGrid = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
AutoAttachItem_1 = require("../../AutoAttach/AutoAttachItem");
FunctionController_1 = require("../../Functional/FunctionController");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
class RecallFunctionAttachGrid extends AutoAttachItem_1.AutoAttachItem
{
    constructor()
    {
        super(...arguments);
        this.P7t = !1
    }
    OnRefreshItem(t)
    {
        t && (this.RecallLayout?.RefreshByDataAsync(t; this.P7t); this.P7t = !1)
    }
    OnSelect()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FunctionGridSelected; this.GetCurrentShowItemIndex())
    }
    OnUnSelect()
    {}
    OnMoveItem()
    {}
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIGridLayout], [1, UE.UIItem]]
    }
    OnStart()
    {
        this.RecallLayout = new GenericLayout_1.GenericLayout(this.GetGridLayout(0), () =>
        {
            return new RecallFunctionItem
        }; this.GetItem(1).GetOwner())
    }
    SetNeedAnim(t)
    {
        this.P7t = t
    }
}
exports.RecallFunctionAttachGrid = RecallFunctionAttachGrid;
class RecallFunctionItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.FunctionId = 0;
        this.ije = () =>
        {
            this.FunctionId && FunctionController_1.FunctionController.OpenFunctionRelateView(this.FunctionId)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIButtonComponent], [2, UE.UISpriteTransition], [3, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.ije]]
    }
    Refresh(t, e, i)
    {
        this.UpdateItem(t)
    }
    UpdateItem(t)
    {
        var e;
        i = ConfigManager_1.ConfigManager.RecallQuestConfig.GetRecallFunctionConfig(t);
        i = (this.FunctionId = i.FunctionId, ConfigManager_1.ConfigManager.RecallQuestConfig.GetRecallFunctionConfig(t));
        t = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), i.FunctionName); this.GetUiSpriteTransition(2));
        10001 === this.FunctionId ? (e = ConfigManager_1.ConfigManager.FunctionConfig.GetRoleFunctionIconPath(); this.SetSpriteTransitionByPath(e, t)) : this.SetSpriteTransitionByPath(i.FunctionIcon, t);
        this.GetItem(3).SetUIActive(!1)
    }
    OnBeforeDestroy()
    {
        var t = this.GetButton(1);
        t.OnPointEnterCallBack.Unbind(), t.OnPointExitCallBack.Unbind()
    }
}
//# sourceMappingURL=RecallFunctionAttachGrid.js.map
