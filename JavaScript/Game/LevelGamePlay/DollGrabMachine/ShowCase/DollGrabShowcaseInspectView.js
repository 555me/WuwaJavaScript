"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabShowcaseInspectView = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
ActivityFunctionalTypeA_1 = require("../../../Module/Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA");
ConditionGroupData_1 = require("../../../Module/Activity/ConditionGroupData");
InventoryDefine_1 = require("../../../Module/Inventory/InventoryDefine");
ItemRewardController_1 = require("../../../Module/ItemReward/ItemRewardController");
LguiUtil_1 = require("../../../Module/Util/LguiUtil");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../Ui/UiManager");
class DollGrabShowcaseInspectView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.O1v = void 0;
        this.F1v = [];
        this.UOt = !0;
        this.N1v = () =>
        {
            this.CloseMe();
            ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.EndToEndlessMode = !0, ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.ChangeShowcasePerformanceState(853095101)
        };
        this.Rvt = () =>
        {
            this.CloseMe()
        };
        this.nIu = () =>
        {
            var t = [];
            const i = ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.ConditionId;
            if (!(i <= 0))
            {
                var e = ConfigManager_1.ConfigManager.ConditionConfig?.GetGroupConditionIds(i);
                if (e)
                {
                    for (const i of e)
                    {
                        var r;
                        o = ConfigManager_1.ConfigManager.ConditionConfig?.GetConditionConfig(i);
                        if (o)
                        {
                            let e = -1;
                            if (!StringUtils_1.StringUtils.IsEmpty(o.Description))
                            {
                                o.AccessId && (r = ConfigManager_1.ConfigManager.GetWayConfig?.GetConfigById(o.AccessId); e = r?.SkipName ?? -1);
                                const n = {
                                    ConditionId: i,
                                    ConditionTextId: o.Description,
                                    IsFinished: !1,
                                    AccessId: o.AccessId,
                                    AccessType: e
                                };
                                t.push(n)
                            }
                        }
                    }
                    const n = new ConditionGroupData_1.ConditionGroupData(i, t);
                    UiManager_1.UiManager.OpenView("CommonConditionView", n)
                }
            }
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIText], [6, UE.UIItem], [7, UE.UIText], [8, UE.UIText], [9, UE.UIItem], [10, UE.UIButtonComponent], [11, UE.UIItem], [12, UE.UIItem]];
        this.BtnBindInfo = [[10;
this.N1v]]
    }
    async zDn()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.lqe.SetCloseCallBack(this.Rvt)
    }
    async V1v()
    {
        this.O1v = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock;
        this.O1v.ButtonCallBack = this.nIu, await this.O1v.CreateByActorAsync(this.GetItem(11).GetOwner())
    }
    RT1()
    {
        var e = this.GetItem(2);
        return LguiUtil_1.LguiUtil.CopyItem(e; this.GetItem(1))
    }
    async H1v(e)
    {
        var t = this.RT1().GetOwner();
        i = new ShowcaseInspectGrid;
        i.SetDollItemInfo(e);
        this.F1v.push(i), await i.CreateThenShowByActorAsync(t)
    }
    async j1v()
    {
        var e = ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.GetCurrentDollItemInfoList();
        t = (this.F1v = [], []);
        for (const i of e) t.push(this.H1v(i));
        await Promise.all(t);
        this.GetItem(2).SetUIActive(!1)
    }
    zcv()
    {
        for (const e of this.F1v) e.InitTransform()
    }
    async Jcv()
    {
        const e = new CustomPromise_1.CustomPromise;
        ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.OpenAllViewCamera(() =>
        {
            e.SetResult(void 0)
        }), await e.Promise
    }
    async OnBeforeStartAsync()
    {
        await Promise.all([this.zDn();
this.V1v();
this.j1v(), ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.InitAllDollShowcaseActors()])
    }
    OnStart()
    {
        this.$1v();
        this.jqe();
        this.brd();
        this.Kkv()
    }
    async OnBeforeShowAsyncImplementImplement()
    {
        this.UOt && (this.UOt = !1, await this.Jcv(), await TimerSystem_1.TimerSystem.Wait(TimerSystem_1.MIN_TIME); this.zcv())
    }
    OnBeforeDestroy()
    {
        ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.ExitDollGrabGameplay()
    }
    $1v()
    {
        var e = ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.GetCollectData();
        e ? (this.GetItem(3).SetUIActive(!0); this.GetText(4).SetText(e.CurrentCollectCount.toString()); this.GetText(5).SetText("/" + e.TotalCollectCount.toString())) : this.GetItem(3).SetUIActive(!1)
    }
    jqe()
    {
        var e, t;
        ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.IsEndlessMode && (e = ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.CurrentScoreRewardData) && (t = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(e.DropId)) ? (this.GetItem(6).SetUIActive(!0); this.GetText(7).SetText(e.GetRewardIndex + "/" + e.NextRewardIndex); t = t.DropPreview.get(InventoryDefine_1.ADVANCED_COIN); this.GetText(8).SetText("x" + t); t = e.GetRewardIndex >= e.NextRewardIndex; this.GetItem(9).SetUIActive(t)) : this.GetItem(6).SetUIActive(!1)
    }
    brd()
    {
        let e = !1;
        var t = ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.ConditionId;
        0 < t && (e = ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckCondition(t.toString(), void 0));
        this.GetButton(10).RootUIComp.SetUIActive(e);
        this.O1v.SetActive(!e), e || (t = ConfigManager_1.ConfigManager.ConditionConfig?.GetConditionGroupConfig(t)) && this.O1v.SetTextByTextId(t.HintText)
    }
    Kkv()
    {
        this.GetItem(12).SetUIActive(!1), ControllerHolder_1.ControllerHolder.DollGrabShowcaseController.SetDeliveryCompleteCallback(() =>
        {
            this.GetItem(12).SetUIActive(!0);
            const e = ModelManager_1.ModelManager.DollGrabModel.DollDeliveryRewardData;
            0 < e.length && ItemRewardController_1.ItemRewardController.OpenCommonRewardView(1009, e, () =>
            {
                ModelManager_1.ModelManager.DollGrabModel.DollDeliveryRewardData.splice(0, e.length)
            }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "DollGrabShowcaseInspectView")
        })
    }
}
exports.DollGrabShowcaseInspectView = DollGrabShowcaseInspectView;
class ShowcaseInspectGrid extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.W1v = void 0;
        this.RGu = () =>
        {
            UiManager_1.UiManager.OpenView("DollGrabShowcaseFocusView"; this.W1v)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent]];
        this.BtnBindInfo = [[0;
this.RGu]]
    }
    InitTransform()
    {
        var e, t;
        this.RootItem.GetCanvasScaler() && (e = this.W1v.DollShowCaseActor)?.IsValid() && (t = Vector_1.Vector.Create(), LguiUtil_1.LguiUtil.ConvertSceneActorPositionToLguiPosition(e, t); this.RootItem?.SetUIWorldLocation(t.ToUeVectorOld()))
    }
    SetDollItemInfo(e)
    {
        this.W1v = e
    }
}
//# sourceMappingURL=DollGrabShowcaseInspectView.js.map
