"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabModel = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
DollGrabItemComboCsvAll_1 = require("../../../Core/Define/ConfigQuery/DollGrabItemComboCsvAll");
DollGrabItemsCsvById_1 = require("../../../Core/Define/ConfigQuery/DollGrabItemsCsvById");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
IComponent_1 = require("../../../UniverseEditor/Interface/IComponent");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
MapDefine_1 = require("../../Module/Map/MapDefine");
DollGrabDefine_1 = require("./DollGrabDefine");
class DollGrabModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.DollGrabMachineGlobalConfig = void 0;
        this.DollGrabClawSequence = void 0;
        this.DollGrabShowSequence = void 0;
        this.A0v = 0;
        this.LightGroupSequenceMap = new Map;
        this.DollMapInfoData = new Map;
        this.DollCacheData = new Map;
        this.DollDeliveryRewardData = [];
        this.ClawReleaseStateCanMoveTimeInternal = 0;
        this.ClawReleaseStateCanMoveTimeLeave = 0;
        this.RHv = "0,0,0";
        this.wHv = "0,0,0"
    }
    get DangerousCountdown()
    {
        return this.A0v
    }
    get ClawReleaseStateCanMoveTime()
    {
        return this.ClawReleaseStateCanMoveTimeInternal
    }
    OnInit()
    {
        var t = new Map;
        e = (this.DollCacheData.set(MapDefine_1.BIG_WORLD_MAP_ID, t), DollGrabItemComboCsvAll_1.configDollGrabItemComboCsvAll.GetConfigList());
        if (e)
            for (const i of e)
                if (0 !== i.MainItemId)
                {
                    var r = DollGrabItemsCsvById_1.configDollGrabItemsCsvById.GetConfig(i.MainItemId);
                    if (r)
                    {
                        let e = t.get(r.ShowcaseBelongType);
                        e || (e = [], t.set(r.ShowcaseBelongType, e));
                        var o = new Set;
                        o.add(r.BindingItemId);
                        for (const l of i.PartItemIds)
                        {
                            var a = DollGrabItemsCsvById_1.configDollGrabItemsCsvById.GetConfig(l);
                            a && o.add(a.BindingItemId)
                        }
                        e.push(o)
                    }
                } return !0
    }
    LoadDollGrabMachineGlobalConfig()
    {
        this.DollGrabMachineGlobalConfig || ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_DollGrabMachineGlobalConfig_C", () =>
        {
            ResourceSystem_1.ResourceSystem.LoadAsync(DollGrabDefine_1.DG_CONFIG_DA_PATH, UE.BP_DollGrabMachineGlobalConfig_C; e =>
            {
                e ? (this.DollGrabMachineGlobalConfig = e; this.A0v = 1e3 * e.危险倒计时; this.ClawReleaseStateCanMoveTimeInternal = 1e3 * e.钩爪松开时恢复移动时间) : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabUtility] 配置加载失败", ["Path", DollGrabDefine_1.DG_CONFIG_DA_PATH])
            })
        })
    }
    ExecuteAdjustPlayerCamera(e, t, r, o)
    {
        MathUtils_1.MathUtils.CommonTempVector.FromUeVector(t.CameraLocation), e.ActorRotationProxy.Quaternion().RotateVector(MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils.CommonTempVector), e.ActorLocationProxy.Addition(MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils.CommonTempVector), MathUtils_1.MathUtils.CommonTempRotator.DeepCopy(e.ActorRotationProxy), MathUtils_1.MathUtils.CommonTempRotator.AdditionEqual(t.CameraRotation), ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera.PlayerComponent.EnterFixSceneSubCamera(MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils.CommonTempRotator, t.Fov, t.FadeInTime, t.FadeOutTime, 2, () =>
        {
            o?.(1)
        }, 0, 0, 0, 0, !1, void 0, !1, void 0, r);
        e = ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera.DisplayComponent?.CurSceneSubCamera?.Camera?.GetCineCameraComponent();
        e && (e.FocusSettings.ManualFocusDistance = 300)
    }
    ExecuteRestorePlayerCamera(e, t)
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera.PlayerComponent.ExitGameplaySubCamera(e, t, !1)
    }
    LoadDollGrabClawSequence(t)
    {
        this.DollGrabMachineGlobalConfig && !this.DollGrabClawSequence && (ResourceSystem_1.ResourceSystem.LoadAsync(this.DollGrabMachineGlobalConfig.钩爪Seq.ToAssetPathName(), UE.LevelSequence; e =>
        {
            e ? (this.DollGrabClawSequence = e, t?.()) : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabModel] 钩爪Seq序列加载失败", ["Path";
this.DollGrabMachineGlobalConfig.钩爪Seq.ToAssetPathName()])
        }), ResourceSystem_1.ResourceSystem.LoadAsync(this.DollGrabMachineGlobalConfig.阿布展示Seq.ToAssetPathName(), UE.LevelSequence; e =>
        {
            e ? this.DollGrabShowSequence = e : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabModel] 阿布展示Seq序列加载失败", ["Path";
this.DollGrabMachineGlobalConfig.阿布展示Seq.ToAssetPathName()])
        }); this.BSv(this.DollGrabMachineGlobalConfig.常态灯光.ToAssetPathName(), 0); this.BSv(this.DollGrabMachineGlobalConfig.完成态灯光.ToAssetPathName(), 1); this.BSv(this.DollGrabMachineGlobalConfig.玩法进行中灯光.ToAssetPathName(), 3); this.BSv(this.DollGrabMachineGlobalConfig.开启玩法灯光.ToAssetPathName(), 2))
    }
    BSv(t, r)
    {
        ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.LevelSequence; e =>
        {
            e ? this.LightGroupSequenceMap.set(r, e) : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabModel] 钩爪Seq序列加载失败", ["Path", t])
        })
    }
    ZIv(e, t)
    {
        e = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(e, t);
        if (e) return (0, IComponent_1.getComponent)(e.ComponentsData, "DollGrabShowcaseComponent")
    }
    eTv(e, t)
    {
        e = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(e, t);
        if (e) return (0, IComponent_1.getComponent)(e.ComponentsData, "DollGrabMachineComponent")
    }
    SetDollMapInfo(e, t)
    {
        this.DollMapInfoData.clear();
        for (const n of e)
        {
            var r = n.r6n;
            let e = this.DollMapInfoData.get(r);
            e || (e = new Map; this.DollMapInfoData.set(r, e));
            for (const h of n.byv)
            {
                var o = new DollGrabDefine_1.DollMapInfo;
                a = this.ZIv(h.Pyv, r);
                if (a)
                {
                    for (const _ of h.Ayv)
                    {
                        var i = DollGrabItemsCsvById_1.configDollGrabItemsCsvById.GetConfig(_);
                        i && o.CollectItemIdSet.add(i.BindingItemId)
                    }
                    e.set(a.BelongType, o)
                }
            }
        }
        for (const d of t)
        {
            var l = d.r6n;
            let e = this.DollMapInfoData.get(l);
            e || (e = new Map; this.DollMapInfoData.set(l, e));
            for (const C of d.Lyv)
            {
                var s = this.eTv(C.F4n, l);
                s && (s = e.get(s.BelongType)) && (s.CurrentScore = C.v10)
            }
        }
    }
    tTv(e, t, r)
    {
        return 0 < (ModelManager_1.ModelManager.InventoryModel?.GetItemCountByConfigId(r) ?? 0) ? 1 : (e = this.DollMapInfoData.get(e)) && (e = e.get(t)) && e.CollectItemIdSet.has(r) ? 3 : 0
    }
    yLv(e, t)
    {
        e = this.ZIv(e, t);
        if (e && e.BindInfiniteModeDollGrabEntityId) return this.eTv(e.BindInfiniteModeDollGrabEntityId, t)
    }
    CanDeliveryDollByAreaId(r, e)
    {
        var t = this.DollCacheData.get(r);
        if (t)
        {
            e = this.ZIv(e, r);
            if (e)
            {
                var o = e.BelongType;
                e = t.get(o);
                if (e)
                    for (const i of e)
                    {
                        let e = 0;
                        t = !0;
                        for (const l of i)
                        {
                            var a = this.tTv(r, o, l);
                            if (0 === a)
                            {
                                t = !1;
                                break
                            }
                            3 === a && e++
                        }
                        if (t && e < i.size) return !0
                    }
            }
        }
        return !1
    }
    IsDollGrabMachineDeliveryComplete(e, t)
    {
        var t = this.yLv(t, e);
        return !!t && !!(e = this.DollMapInfoData.get(e)) && !!(e = e.get(t.BelongType)) && (t = t.InfiniteModeData?.ScoreReward?.TargetScore ?? 0, e.CurrentScore >= t)
    }
    GetDollGrabMachineDeliveryScore(e, t)
    {
        t = this.yLv(t, e);
        return t ? t.InfiniteModeData?.ScoreReward?.TargetScore ?? 0 : 0
    }
    GetDollGrabMachineReward(e, t)
    {
        var r = this.yLv(t, e);
        if (!r || !r.InfiniteModeData?.ScoreReward?.RewardId) return {
            FinishRecord: !1,
            ItemList: []
        };
        e = this.IsDollGrabMachineDeliveryComplete(e, t);
        t = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(r.InfiniteModeData.ScoreReward.RewardId);
        if (!t) return {
            FinishRecord: !1,
            ItemList: []
        };
        var o, a;
        i = [];
        for ([o, a] of t.DropPreview)
        {
            var l = [
            {
                ItemId: o,
                IncId: 0
            }, a];
            i.push(l)
        }
        return {
            FinishRecord: e,
            ItemList: i
        }
    }
    ToggleCancelShadowCache(e)
    {
        e ? (this.RHv = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetCVarString("r.Shadow.CacheMode3CacheUpdateIntervals"); this.wHv = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetCVarString("r.Shadow.DirectLightCacheNeedOriginChange"), UE.KuroStaticLibrary.SetConsoleVariableWithCurrentPriority_String("r.Shadow.CacheMode3CacheUpdateIntervals", "0,0,0"), UE.KuroStaticLibrary.SetConsoleVariableWithCurrentPriority_String("r.Shadow.DirectLightCacheNeedOriginChange", "0,0,0")) : (UE.KuroStaticLibrary.SetConsoleVariableWithCurrentPriority_String("r.Shadow.CacheMode3CacheUpdateIntervals"; this.RHv), UE.KuroStaticLibrary.SetConsoleVariableWithCurrentPriority_String("r.Shadow.DirectLightCacheNeedOriginChange"; this.wHv))
    }
}
exports.DollGrabModel = DollGrabModel;
//# sourceMappingURL=DollGrabModel.js.map
