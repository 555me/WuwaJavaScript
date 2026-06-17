"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorcycleRailMoveView = void 0;
const UE = require("ue");
Info_1 = require("../../../../../Core/Common/Info");
InputEnums_1 = require("../../../../Input/InputEnums");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase");
InputDistributeController_1 = require("../../../../Ui/InputDistribute/InputDistributeController");
InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine");
MoveSkillItem_1 = require("../MoveSkillItem");
actionNameList = [InputMappingsDefine_1.actionMappings.向左移动, InputMappingsDefine_1.actionMappings.向右移动];
switchLeftTag = 1284083505;
switchRightTag = 578211242;
EFFECT_ID = 1003;
class MotorcycleRailMoveView extends UiTickViewBase_1.UiTickViewBase
{

    constructor()
    {

        super(...arguments);
        this.det = [];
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
        this.wRm = (e, t) =>
        {

            this.det[0].SetCustomSkillItemEnable(t);
            this.det[0].SetCustomDynamicEffectId(t ? EFFECT_ID : 0)
        };
        this.LRm = (e, t) =>
        {

            this.det[1].SetCustomSkillItemEnable(t);
            this.det[1].SetCustomDynamicEffectId(t ? EFFECT_ID : 0)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        await this.NewAllSkillItems();
        this.Cet()
    }
    OnStart()
    {

        super.OnStart();
        this.Hwc()
    }
    OnBeforeShow()
    {

        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(15, [12, 7, 8, 40, 41], !1)
    }
    OnAfterHide()
    {

        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(15, [12, 7, 8, 40, 41], !0)
    }
    async NewAllSkillItems()
    {

        var e = [this.GetItem(0).GetOwner();
this.GetItem(1).GetOwner()];
        await Promise.all(e.map(async (e, t) => this.fet(e, t)))
    }
    async fet(e, t)
    {

        var i = new MoveSkillItem_1.MoveSkillItem;
        return await i.NewByRootActorAsync(e, t);
        this.det.push(i), i
    }
    Cet()
    {

        this.det[0].RefreshByMoveType(InputEnums_1.EInputAxis.MoveRight, -1, !1);
        this.det[1].RefreshByMoveType(InputEnums_1.EInputAxis.MoveRight, 1, !1);
        this.det[0].RefreshKeyByActionName(actionNameList[0]);
        this.det[1].RefreshKeyByActionName(actionNameList[1]);
        this.det[0].SetCustomSkillItemEnable(!1);
        this.det[1].SetCustomSkillItemEnable(!1)
    }
    OnAddEventListener()
    {

        Info_1.Info.IsInTouch() || InputDistributeController_1.InputDistributeController.BindActions(actionNameList; this.bMe)
    }
    OnRemoveEventListener()
    {

        Info_1.Info.IsInTouch() || InputDistributeController_1.InputDistributeController.UnBindActions(actionNameList; this.bMe)
    }
    OnBeforeDestroy()
    {

        for (const e of this.det) e.Destroy();
        this.det.length = 0;
        this.m$e()
    }
    Hwc()
    {

        var e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        ControllerHolder_1.ControllerHolder.FormationDataController.IsPlayerExist(e) && (this.m$e(); this.c$e())
    }
    c$e()
    {

        var e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        ControllerHolder_1.ControllerHolder.FormationDataController.IsPlayerExist(e) && (e = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(e)?.GetComponent(215)) && (this.mdt(e, switchLeftTag; this.wRm, !0); this.mdt(e, switchRightTag; this.LRm, !0))
    }
    m$e()
    {

        for (const e of this.ldt) e.EndTask();
        this.ldt.length = 0
    }
    mdt(e, t, i; s = !1)
    {

        s && e.HasTag(t) && i(t, !0);
        s = e.ListenForTagAddOrRemove(t, i);
        s && this.ldt.push(s)
    }
    OnTick(e)
    {

        for (const t of this.det) t.Tick(e)
    }
}
exports.MotorcycleRailMoveView = MotorcycleRailMoveView;
//# sourceMappingURL=MotorcycleRailMoveView.js.map
