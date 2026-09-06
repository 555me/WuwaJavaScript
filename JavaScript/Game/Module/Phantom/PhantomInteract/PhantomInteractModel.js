"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhantomInteractModel = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
ModelBase_1 = require("../../../../Core/Framework/ModelBase");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
GameSettingsDeviceRender_1 = require("../../../GameSettings/GameSettingsDeviceRender");
Global_1 = require("../../../Global");
GlobalData_1 = require("../../../GlobalData");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
PhantomInteractDefine_1 = require("./PhantomInteractDefine");
PhantomInteractViewModel_1 = require("./PhantomInteractViewModel");
phantomInteractExploreIdSet = new Set([1007, 6008]);
REOPEN_AUTO_EXPOSURE_DELAY = 2e3;
class PhantomInteractModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.InteractInfoData = new PhantomInteractDefine_1.PhantomInteractInfoData;
        this.EditViewModel = new PhantomInteractViewModel_1.PhantomInteractEditViewModel;
        this.sMf = 0;
        this.CGf = 0;
        this.pGf = 0;
        this.rLg = new Map;
        this.mxg = new Set;
        this.TDe = void 0;
        this.s5g = !1;
        this.aMf = e =>
        {
            var t = e.SelectedGridData;
            let o = 0;
            var i = e.SelectedItemData?.MonsterId ?? 0;
            t = (o = t && t.MonsterId !== i ? t.MonsterId : o) <= 0 ? -1 : this.InteractInfoData.EquippedVisionData.findIndex(e => e.MonsterId === o);
            0 < i && 0 <= t && this.SetEquippedPhantom(t, i);
            this.SetEquippedPhantom(e.SelectedItemIndex, o), e.SelectItem(e.SelectedItemIndex), ControllerHolder_1.ControllerHolder.PhantomInteractController.UpdateEquippedPhantom()
        };
        this.Kbf = e =>
        {
            const t = e.GetFilteredRecommendedIdList();
            var o;
            0 !== t.length && ((o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(424)).FunctionMap.set(2, () =>
            {
                this.FullReplaceEquippedPhantoms(t), e.SelectItem(0), e.EquipRecommendCallback(), ControllerHolder_1.ControllerHolder.PhantomInteractController.UpdateEquippedPhantom()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o))
        };
        this.Xbf = e =>
        {
            var t;
            e.SelectedGridData && (1 < (e.SelectedGridData?.SkinIds.length ?? 0) ? (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("PhantomDisplay_AppearanceChanged"), [e, t] = this.GridMoveToNextSkin(e.SelectedGridData.MonsterId), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 96, "声骸皮肤切换", ["MonsterId", e], ["NewSkinId", t]), e < 0 || t < 0 || ControllerHolder_1.ControllerHolder.PhantomInteractController.UpdateEquippedPhantomSkin(e, t)) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("PhantomDisplay_AppearanceLocked"))
        }
    }
    get SummonMonsterId()
    {
        return this.sMf
    }
    get OpenSkillInfo()
    {
        return [this.pGf;
this.CGf]
    }
    SetSummonMonsterId(e)
    {
        this.sMf = e
    }
    InitEditViewModel(e)
    {
        this.EditViewModel = new PhantomInteractViewModel_1.PhantomInteractEditViewModel;
        this.EditViewModel.InitData(this.InteractInfoData, e);
        this.EditViewModel.SetConfirmEquipHandler(this.aMf);
        this.EditViewModel.SetEquipRecommendHandler(this.Kbf);
        this.EditViewModel.SetMoveNextSkinHandler(this.Xbf)
    }
    CacheOpenSkillInfo(e, t)
    {
        this.pGf = e;
        this.CGf = t
    }
    DisableAutoExposureOnViewOpen()
    {
        this._1o(), GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsAutoExposureOn() && (this.s5g = !0, UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Kuro.AutoExposure 0"))
    }
    ReEnableAutoExposureOnViewClose()
    {
        this.s5g && (this.TDe = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Kuro.AutoExposure 1");
            this.TDe = void 0;
            this.s5g = !1
        }, REOPEN_AUTO_EXPOSURE_DELAY))
    }
    Ybf(e)
    {
        var t = this.InteractInfoData.EquippedVisionData[e];
        o = t.MonsterId;
        i = (this.InteractInfoData.EquippedMonsterIdMap.delete(o); this.InteractInfoData.GridItemDataMap.get(o));
        i && (i.InSlotIndex = -1);
        this.InteractInfoData.EquippedMonsterIdMap.delete(o), t.LoadEmpty(e)
    }
    zbf(e, t)
    {
        var o = this.InteractInfoData.EquippedVisionData[e];
        i = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemByMonsterId(t);
        i && i[0] && (o.LoadData(e, t); this.InteractInfoData.EquippedMonsterIdMap.set(t, e); i = this.InteractInfoData.GridItemDataMap.get(t)) && (i.InSlotIndex = e)
    }
    SetEquippedPhantom(e, t)
    {
        var o = this.InteractInfoData.EquippedVisionData[e];
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 96, "声骸装配编辑", ["位置", e], ["原有怪物ID", o.MonsterId], ["新怪物ID", t]), o && t !== o.MonsterId && (0 <= (o = this.InteractInfoData.EquippedVisionData.findIndex(e => e.MonsterId === t)) && this.Ybf(o); this.Ybf(e), t <= 0 || this.zbf(e, t))
    }
    FullReplaceEquippedPhantoms(o)
    {
        let i = 0;
        for (let t = 0; t < this.InteractInfoData.EquippedVisionData.length; t++)
        {
            let e = 0;
            for (; i < o.length; i++)
            {
                if (e = o[i]; this.InteractInfoData.GridItemDataMap.get(e))
                {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 96, "声骸装配推荐替换", ["input id", o[i]]);
                    break
                }
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhantomInteraction", 96, "声骸装配推荐替换-未解锁", ["input id", e]);
                e = 0
            }
            this.SetEquippedPhantom(t, e), i++;
            this.SetPhantomInteractUnlockRedDot(e, !1)
        }
    }
    GridMoveToNextSkin(e)
    {
        const t = this.InteractInfoData.GridItemDataMap.get(e);
        var o;
        return !t || t.SkinIds.length <= 1 || (o = t.SkinIds.findIndex(e => e === t.EquippedSkin)) < 0 ? [-1, -1] : (o = (o + 1) % t.SkinIds.length; o = t.SkinIds[o], t.LoadSkinId(o), [e, o])
    }
    CheckPhantomInteractUnlockRedDot(e)
    {
        return !(e <= 0) && ((LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.PhantomInteractNewUnlock) ?? new Map).get(e) ?? !1)
    }
    CheckAnyPhantomInteractUnlockRedDot()
    {
        for (const e of this.InteractInfoData.GridItemDataList)
            if (this.CheckPhantomInteractUnlockRedDot(e.MonsterId)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 96, "存在声骸交互解锁红点", ["id", e.MonsterId]), !0;
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 96, "没有存在声骸交互解锁红点"), !1
    }
    SetPhantomInteractUnlockRedDot(e, t)
    {
        var o;
        e <= 0 || ((o = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.PhantomInteractNewUnlock) ?? new Map).set(e, t), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.PhantomInteractNewUnlock, o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 96, "设置声骸交互解锁红点", ["id", e], ["value", t]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomInteractNewUnlock, e))
    }
    CheckIsPhantomInteractExploreTool(e)
    {
        return phantomInteractExploreIdSet.has(e)
    }
    _1o()
    {
        this.TDe && (TimerSystem_1.GameplayTimerSystem.Remove(this.TDe); this.TDe = void 0)
    }
    OnClear()
    {
        return this._1o(), !0
    }
    AddVisionDisplayTargetPoint(e, t)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 94, "增加挂点记录", ["entityId", e], ["pointLocation", t]);
        this.rLg.set(e, t)
    }
    RemoveVisionDisplayTargetPoint(e)
    {
        this.rLg.has(e) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 94, "移除挂点记录", ["entityId", e]); this.rLg.delete(e))
    }
    GetClosetVisionDisplayTargetPoint()
    {
        var e = Global_1.Global.BaseCharacter.CharacterActorComponent.ActorLocationProxy;
        let t = void 0;
        o = 0;
        for (const n of this.rLg.values())
        {
            var i = MathUtils_1.MathUtils.VectorDistance(e, n);
            (void 0 === t || i < o) && (t = n; o = i)
        }
        return t && Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 94, "获取最近挂点", ["playerLocation", e], ["point", t], ["distance", o]), t
    }
    AddVisionDisplayHighlightExploreType(e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 94, "记录高亮声骸显像类型", ["type", e]);
        this.mxg.add(e)
    }
    RemoveVisionDisplayHighlightExploreType(e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 94, "移除高亮声骸显像类型", ["type", e]);
        this.mxg.delete(e)
    }
    GetVisionDisplayHighlightExploreTypes()
    {
        return Array.from(this.mxg)
    }
}
exports.PhantomInteractModel = PhantomInteractModel;
//# sourceMappingURL=PhantomInteractModel.js.map
