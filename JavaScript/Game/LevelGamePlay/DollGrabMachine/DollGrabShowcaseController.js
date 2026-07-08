"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabShowcaseController = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
DollGrabItemsCsvById_1 = require("../../../Core/Define/ConfigQuery/DollGrabItemsCsvById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Net_1 = require("../../../Core/Net/Net");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
TsInteractionUtils_1 = require("../../Module/Interaction/TsInteractionUtils");
RewardItemData_1 = require("../../Module/ItemReward/RewardData/RewardItemData");
LguiUtil_1 = require("../../Module/Util/LguiUtil");
UiDefine_1 = require("../../Ui/Define/UiDefine");
UiManager_1 = require("../../Ui/UiManager");
DollGrabDefine_1 = require("./DollGrabDefine");
class DollGrabShowcaseController extends ControllerBase_1.ControllerBase
{
    static get Dhp()
    {
        if (this.vjp)
        {
            var e = this.vjp.BindInfiniteModeDollGrabEntityId;
            if (e)
            {
                e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
                if (e && e.Entity)
                {
                    e = e.Entity.GetComponent(374);
                    if (e) return e
                }
            }
        }
    }
    static get DeliveryRewards()
    {
        if (this.vjp) return this.vjp.DeliveryRewards
    }
    static get ConditionId()
    {
        return this.Dhp?.ConditionId ?? 0
    }
    static get IsEndlessMode()
    {
        return this.Dhp?.IsEndlessMode ?? !1
    }
    static get CurrentScoreRewardData()
    {
        return this.Dhp?.CurrentScoreRewardData
    }
    static OnInit()
    {
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("DollGrabMachine", 93, "[DollGrabMachineController] 初始化"), ModelManager_1.ModelManager.DollGrabModel.LoadDollGrabMachineGlobalConfig(), !0
    }
    static OpenDollGrabShowcaseInspectView()
    {
        this.xhp || (UiManager_1.UiManager.OpenView("DollGrabShowcaseInspectView", void 0, () =>
        {
            this.vjp.OnStartShowcaseGameplay()
        }); this.xhp = !0, TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("DollGrabShowcaseInspectView"))
    }
    static async InitAllDollShowcaseActors()
    {
        this.vjp && await this.vjp.InitAllDollShowcaseActors()
    }
    static StartDollGrabShowcaseView(e)
    {
        var t;
        this.xhp || ((t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.ShowcaseEntityId)) && t.Entity ? (this.vjp = t.Entity.GetComponent(376); this.vjp ? this.OpenDollGrabShowcaseInspectView() : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabShowcase] 娃娃展示柜实体没有SceneItemDollGrabShowcaseComponent组件")) : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabShowcase] 娃娃展示柜实体不存在", ["entityId";
e.ShowcaseEntityId]))
    }
    static StartDollGrabShowcaseViewByDelivery()
    {
        !this.xhp && this.vjp && (UiManager_1.UiManager.IsViewOpen("DollGrabDeliveryView") && UiManager_1.UiManager.CloseView("DollGrabDeliveryView"); this.OpenDollGrabShowcaseInspectView())
    }
    static OpenAllViewCamera(e)
    {
        var t, r, i;
        this.vjp && ((t = this.vjp.Entity.GetComponent(219)) ? (r = this.vjp.AllViewCameraInfo) && (MathUtils_1.MathUtils.CommonTempVector.Set(r.PosAndRot.X ?? 0, r.PosAndRot.Y ?? 0, r.PosAndRot.Z ?? 0), MathUtils_1.MathUtils.CommonTempRotator.Set(r.PosAndRot.Pitch ?? 0, r.PosAndRot.A ?? 0, r.PosAndRot.Roll ?? 0); i = ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera.DisplayComponent.CineCamera; r = LguiUtil_1.LguiUtil.AdaptFieldOfViewByViewport(r.Fov ?? 0, i?.AspectRatio ?? DollGrabDefine_1.BASE_ASPECT_RATIO); i = new DollGrabDefine_1.DollGrabCameraConfig(MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils.CommonTempRotator, .5, .5, !0, !0, r), ModelManager_1.ModelManager.DollGrabModel.ExecuteAdjustPlayerCamera(t, i, DollGrabDefine_1.DOLL_GRAB_MACHINE_CAMERA_REASON, e)) : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabShowcase] 娃娃展示柜实体没有SceneItemActorComponent组件"))
    }
    static async OpenFocusViewCamera(e)
    {
        if (this.vjp)
        {
            var t = this.vjp.Entity.GetComponent(219);
            if (t)
            {
                MathUtils_1.MathUtils.CommonTempVector.Set(e.Location.X ?? 0, e.Location.Y ?? 0, e.Location.Z ?? 0), MathUtils_1.MathUtils.CommonTempRotator.Set(e.Rotation.Pitch ?? 0, e.Rotation.Yaw ?? 0, e.Rotation.Roll ?? 0);
                var r = ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera.DisplayComponent.CineCamera;
                r = LguiUtil_1.LguiUtil.AdaptFieldOfViewByViewport(e.Fov ?? 0, r?.AspectRatio ?? DollGrabDefine_1.BASE_ASPECT_RATIO);
                e = (Log_1.Log.CheckInfo() && Log_1.Log.Info("DollGrabMachine", 10, "[OpenFocusViewCamera] FOV适配屏幕分辨率", ["ConfigFov", e.Fov ?? 0], ["RealFov", r]), new DollGrabDefine_1.DollGrabCameraConfig(MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils.CommonTempRotator, .5, .5, !0, !0, r));
                const i = new CustomPromise_1.CustomPromise;
                ModelManager_1.ModelManager.DollGrabModel.ExecuteAdjustPlayerCamera(t, e, DollGrabDefine_1.DOLL_GRAB_MACHINE_CAMERA_REASON, () =>
                {
                    i.SetResult()
                }), await i.Promise
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabShowcase] 娃娃展示柜实体没有SceneItemActorComponent组件")
        }
    }
    static ExitDollGrabGameplay()
    {
        this.xhp = !1;
        this.EndToEndlessMode || ModelManager_1.ModelManager.DollGrabModel.ExecuteRestorePlayerCamera(DollGrabDefine_1.DOLL_GRAB_MACHINE_CAMERA_REASON);
        this.EndToEndlessMode = !1;
        this.vjp.OnEndShowcaseGameplay();
        this.vjp = void 0
    }
    static OnClickMoveInput(e, t)
    {
        if (0 === t) switch (e)
        {
            case "向左移动":
                this.vjp.OpenDollViewCamera(350001);
                break;
            case "向右移动":
                this.vjp.OpenDollViewCamera(350002)
        }
        else switch (e)
        {
            case "向左移动":
            case "向右移动":
                this.vjp.CloseDollViewCamera()
        }
    }
    static OnNotifyDollDelivery(e)
    {
        var t, r;
        i = new Map;
        for (const n of e.$fp)
        {
            var o = DollGrabItemsCsvById_1.configDollGrabItemsCsvById.GetConfig(n);
            o ? (i.has(o.ShowcaseBelongType) || i.set(o.ShowcaseBelongType, []), i.get(o.ShowcaseBelongType).push(n)) : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[OnNotifyDollDelivery] 交付娃娃信息配置缺失", ["ItemId", n])
        }
        for ([t, r] of i) this.AKp.has(t) ? this.AKp.get(t).OnNotifyDollDeliveryInfos(r, !0) : this.DKp.has(t) ? this.DKp.get(t).push(...r) : this.DKp.set(t, r);
        for (const c of e.QSs)
        {
            var a = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreview(c);
            if (a)
                for (var [l, s] of a)
                {
                    l = new RewardItemData_1.RewardItemData(l, s);
                    ModelManager_1.ModelManager.DollGrabModel.DollDeliveryRewardData.push(l)
                }
            else Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[OnNotifyDollDelivery] 交付掉落信息配置缺失", ["DropId", c])
        }
    }
    static OnClickDelivery()
    {
        var e;
        this.vjp && ((e = Protocol_1.Aki.Protocol.P3p.create()).Hfp = this.vjp.PdDataId, Net_1.Net.Call(17521, e; e =>
        {
            void 0 !== e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && (Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[OnClickDelivery] 交付请求失败", ["errorCode", e.Q4n]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineDeliveryFinish, !1))
        }))
    }
    static RegisterShowcase(e)
    {
        this.AKp.has(e.BelongType) || (this.AKp.set(e.BelongType, e); this.DKp.has(e.BelongType) && (e.OnNotifyDollDeliveryInfos(this.DKp.get(e.BelongType), !0); this.DKp.delete(e.BelongType)))
    }
    static UnregisterShowcase(e)
    {
        this.AKp.has(e.BelongType) && this.AKp.delete(e.BelongType)
    }
    static GetCurrentDollItemInfoList()
    {
        return this.vjp ? this.vjp.GetDollItemInfoList() : []
    }
    static GetCollectData()
    {
        if (this.vjp) return this.vjp.GetCollectData()
    }
    static async StartDollGrabDeliveryView(e)
    {
        if (this.AKp.has(e.BelongType)) return this.vjp = e, UiManager_1.UiManager.OpenViewAsync("DollGrabDeliveryView")
    }
    static GetShowcaseBindingItemIds()
    {
        return this.vjp ? this.vjp.GetAllBindingItemIds() : []
    }
    static SetDeliveryCompleteCallback(e)
    {
        this.vjp && this.vjp.SetDeliveryCompleteCallback(e)
    }
    static async RequestDollMachineMapInfoAsync()
    {
        var e = Protocol_1.Aki.Protocol.z_v.create();
        e = await Net_1.Net.CallAsync(21104, e, UiDefine_1.UI_REQUEST_TIMEOUT);
        return !!e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager.DollGrabModel.SetDollMapInfo(e.euv, e.Z_v) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26595), !0)
    }
    static ChangeShowcasePerformanceState(e)
    {
        var t;
        this.vjp && (t = this.vjp.Entity.GetComponent(148)) && t.ChangePerformanceState(e)
    }
}(exports.DollGrabShowcaseController = DollGrabShowcaseController).vjp = void 0;
DollGrabShowcaseController.xhp = !1;
DollGrabShowcaseController.DKp = new Map;
DollGrabShowcaseController.AKp = new Map;
DollGrabShowcaseController.EndToEndlessMode = !1;
//# sourceMappingURL=DollGrabShowcaseController.js.map
