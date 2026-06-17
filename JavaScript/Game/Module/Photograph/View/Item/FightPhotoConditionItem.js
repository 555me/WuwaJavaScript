"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FightPhotoConditionItem = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../Util/LguiUtil");
class FightPhotoConditionItem extends GridProxyAbstract_1.GridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.lNe = void 0;
        this.Evm = !1;
        this.BPd = () =>
        {

            this.RefreshConditionStatus()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText], [2, UE.UITexture]]
    }
    OnBeforeShow()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeFightPhotoOption; this.BPd)
    }
    Refresh(e, t, i)
    {

        this.lNe = e.Condition;
        this.Evm = e.IsNeedCheckRole, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Text);
        this.RefreshConditionStatus()
    }
    RefreshConditionStatus()
    {

        var e = ControllerHolder_1.ControllerHolder.PhotographController.CurrentBtNode;
        e && e.InProgress && (e = !this.Evm || e.CheckIsTargetRole(); e = ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(this.lNe, void 0) && e; this.GetSprite(0)?.SetUIActive(e); this.GetTexture(2)?.SetUIActive(e))
    }
    OnBeforeHide()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeFightPhotoOption; this.BPd)
    }
}
exports.FightPhotoConditionItem = FightPhotoConditionItem;
//# sourceMappingURL=FightPhotoConditionItem.js.map
