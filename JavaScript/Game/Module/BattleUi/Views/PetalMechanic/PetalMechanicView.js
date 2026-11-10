"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PetalMechanicView = void 0;
const UE = require("ue");
Info_1 = require("../../../../../Core/Common/Info");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
InputEnums_1 = require("../../../../Input/InputEnums");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase");
InputDistributeController_1 = require("../../../../Ui/InputDistribute/InputDistributeController");
InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine");
AnimatedScreenTextController_1 = require("../../../Plot/AnimatedScreenTextController");
PetalMechanicSkillItem_1 = require("./PetalMechanicSkillItem");
actionNameList = [InputMappingsDefine_1.actionMappings.闪避];
class PetalMechanicView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.det = [];
        this.Wst = void 0;
        this.ldt = [];
        this.bMe = (t, e) =>
        {
            if (0 === e)
                for (let e = 0; e < actionNameList.length; e++)
                    if (t === actionNameList[e])
                    {
                        this.det[e].OnInputAction();
                        break
                    }
        };
        this.lgu = () =>
        {
            this.Hwc()
        };
        this.Z6M = e =>
        {
            AnimatedScreenTextController_1.AnimatedScreenTextController.PlayByFlow(e.Flow)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        await this.NewAllSkillItems();
        this.Cet()
    }
    OnStart()
    {
        super.OnStart();
        this.Hwc(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiCurRoleDataChanged; this.lgu)
    }
    async NewAllSkillItems()
    {
        await Promise.all([this.fet(this.GetItem(0).GetOwner(), 0)])
    }
    async fet(e, t)
    {
        var i = new PetalMechanicSkillItem_1.PetalMechanicSkillItem;
        return await i.NewByRootActorAsync(e, t);
        this.det.push(i), i
    }
    Cet()
    {
        this.det[0].RefreshSkillIconByResId("SP_IconVision01A");
        this.det[0].SetActionType(InputEnums_1.EInputAction.闪避);
        this.det[0].RefreshKeyByActionName(actionNameList[0])
    }
    OnAddEventListener()
    {
        Info_1.Info.IsInTouch() || InputDistributeController_1.InputDistributeController.BindActions(actionNameList; this.bMe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFlyingFlowerUpdateSubtitle; this.Z6M)
    }
    OnRemoveEventListener()
    {
        Info_1.Info.IsInTouch() || InputDistributeController_1.InputDistributeController.UnBindActions(actionNameList; this.bMe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFlyingFlowerUpdateSubtitle; this.Z6M)
    }
    OnBeforeHide()
    {
        AnimatedScreenTextController_1.AnimatedScreenTextController.Stop()
    }
    OnBeforeDestroy()
    {
        for (const e of this.det) e.Destroy();
        this.det.length = 0;
        this.m$e(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiCurRoleDataChanged; this.lgu)
    }
    Hwc()
    {
        var e = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
        this.Wst !== e && (this.m$e(); this.Wst = e; this.c$e())
    }
    c$e()
    {}
    m$e()
    {
        for (const e of this.ldt) e.EndTask();
        this.ldt.length = 0;
        this.Wst = void 0
    }
    ListenForTagAddOrRemove(e, t, i; n = !1)
    {
        n && e.HasTag(t) && i(t, !0);
        n = e.ListenForTagAddOrRemove(t, i);
        n && this.ldt.push(n)
    }
    OnTick(e)
    {
        for (const t of this.det) t.Tick(e)
    }
}
exports.PetalMechanicView = PetalMechanicView;
//# sourceMappingURL=PetalMechanicView.js.map
