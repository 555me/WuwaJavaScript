"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomInteractModel = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ModelBase_1 = require("../../../../Core/Framework/ModelBase"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    GameSettingsDeviceRender_1 = require("../../../GameSettings/GameSettingsDeviceRender"),
    GlobalData_1 = require("../../../GlobalData"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    PhantomInteractController_1 = require("./PhantomInteractController"),
    PhantomInteractDefine_1 = require("./PhantomInteractDefine"),
    PhantomInteractViewModel_1 = require("./PhantomInteractViewModel"),
    phantomInteractExploreIdSet = new Set([1007, 6008]),
    REOPEN_AUTO_EXPOSURE_DELAY = 2e3;
class PhantomInteractModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.InteractInfoData = new PhantomInteractDefine_1.PhantomInteractInfoData, this.EditViewModel = new PhantomInteractViewModel_1.PhantomInteractEditViewModel, this.ngf = 0, this.BUf = 0, this.kUf = 0, this.TDe = void 0, this.Rig = !1, this.sgf = e => {
            var t = e.SelectedGridData;
            let o = 0;
            var r = e.SelectedItemData?.MonsterId ?? 0,
                t = (o = t && t.MonsterId !== r ? t.MonsterId : o) <= 0 ? -1 : this.InteractInfoData.EquippedVisionData.findIndex(e => e.MonsterId === o);
            0 < r && 0 <= t && this.SetEquippedPhantom(t, r), this.SetEquippedPhantom(e.SelectedItemIndex, o), e.SelectItem(e.SelectedItemIndex), PhantomInteractController_1.PhantomInteractController.UpdateEquippedPhantom()
        }, this.fEf = e => {
            const t = e.GetFilteredRecommendedIdList();
            var o;
            0 !== t.length && ((o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(424)).FunctionMap.set(2, () => {
                this.FullReplaceEquippedPhantoms(t), e.SelectItem(0), e.EquipRecommendCallback(), PhantomInteractController_1.PhantomInteractController.UpdateEquippedPhantom()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o))
        }, this.gEf = e => {
            var t;
            e.SelectedGridData && (1 < (e.SelectedGridData?.SkinIds.length ?? 0) ? (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("PhantomDisplay_AppearanceChanged"), [e, t] = this.GridMoveToNextSkin(e.SelectedGridData.MonsterId), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 95, "声骸皮肤切换", ["MonsterId", e], ["NewSkinId", t]), e < 0 || t < 0 || PhantomInteractController_1.PhantomInteractController.UpdateEquippedPhantomSkin(e, t)) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("PhantomDisplay_AppearanceLocked"))
        }
    }
    get SummonMonsterId() {
        return this.ngf
    }
    get OpenSkillInfo() {
        return [this.kUf, this.BUf]
    }
    SetSummonMonsterId(e) {
        this.ngf = e
    }
    InitEditViewModel(e) {
        this.EditViewModel = new PhantomInteractViewModel_1.PhantomInteractEditViewModel, this.EditViewModel.InitData(this.InteractInfoData, e), this.EditViewModel.SetConfirmEquipHandler(this.sgf), this.EditViewModel.SetEquipRecommendHandler(this.fEf), this.EditViewModel.SetMoveNextSkinHandler(this.gEf)
    }
    CacheOpenSkillInfo(e, t) {
        this.kUf = e, this.BUf = t
    }
    DisableAutoExposureOnViewOpen() {
        this._1o(), GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsAutoExposureOn() && (this.Rig = !0, UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Kuro.AutoExposure 0"))
    }
    ReEnableAutoExposureOnViewClose() {
        this.Rig && (this.TDe = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Kuro.AutoExposure 1"), this.TDe = void 0, this.Rig = !1
        }, REOPEN_AUTO_EXPOSURE_DELAY))
    }
    CEf(e) {
        var t = this.InteractInfoData.EquippedVisionData[e],
            o = t.MonsterId,
            r = (this.InteractInfoData.EquippedMonsterIdMap.delete(o), this.InteractInfoData.GridItemDataMap.get(o));
        r && (r.InSlotIndex = -1), this.InteractInfoData.EquippedMonsterIdMap.delete(o), t.LoadEmpty(e)
    }
    pEf(e, t) {
        var o = this.InteractInfoData.EquippedVisionData[e],
            r = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemByMonsterId(t);
        r && r[0] && (o.LoadData(e, t), this.InteractInfoData.EquippedMonsterIdMap.set(t, e), r = this.InteractInfoData.GridItemDataMap.get(t)) && (r.InSlotIndex = e)
    }
    SetEquippedPhantom(e, t) {
        var o = this.InteractInfoData.EquippedVisionData[e];
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 95, "声骸装配编辑", ["位置", e], ["原有怪物ID", o.MonsterId], ["新怪物ID", t]), o && t !== o.MonsterId && (0 <= (o = this.InteractInfoData.EquippedVisionData.findIndex(e => e.MonsterId === t)) && this.CEf(o), this.CEf(e), t <= 0 || this.pEf(e, t))
    }
    FullReplaceEquippedPhantoms(o) {
        let r = 0;
        for (let t = 0; t < this.InteractInfoData.EquippedVisionData.length; t++) {
            let e = 0;
            for (; r < o.length; r++) {
                if (e = o[r], this.InteractInfoData.GridItemDataMap.get(e)) {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 95, "声骸装配推荐替换", ["input id", o[r]]);
                    break
                }
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("PhantomInteraction", 95, "声骸装配推荐替换-未解锁", ["input id", e]), e = 0
            }
            this.SetEquippedPhantom(t, e), r++, PhantomInteractModel.SetPhantomInteractUnlockRedDot(e, !1)
        }
    }
    GridMoveToNextSkin(e) {
        const t = this.InteractInfoData.GridItemDataMap.get(e);
        var o;
        return !t || t.SkinIds.length <= 1 || (o = t.SkinIds.findIndex(e => e === t.EquippedSkin)) < 0 ? [-1, -1] : (o = (o + 1) % t.SkinIds.length, o = t.SkinIds[o], t.LoadSkinId(o), [e, o])
    }
    static CheckPhantomInteractUnlockRedDot(e) {
        return !(e <= 0) && ((LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.PhantomInteractNewUnlock) ?? new Map).get(e) ?? !1)
    }
    CheckAnyPhantomInteractUnlockRedDot() {
        for (const e of this.InteractInfoData.GridItemDataList)
            if (PhantomInteractModel.CheckPhantomInteractUnlockRedDot(e.MonsterId)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 95, "存在声骸交互解锁红点", ["id", e.MonsterId]), !0;
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 95, "没有存在声骸交互解锁红点"), !1
    }
    static SetPhantomInteractUnlockRedDot(e, t) {
        var o;
        e <= 0 || ((o = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.PhantomInteractNewUnlock) ?? new Map).set(e, t), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.PhantomInteractNewUnlock, o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 95, "设置声骸交互解锁红点", ["id", e], ["value", t]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomInteractNewUnlock, e))
    }
    static CheckIsPhantomInteractExploreTool(e) {
        return phantomInteractExploreIdSet.has(e)
    }
    _1o() {
        this.TDe && (TimerSystem_1.GameplayTimerSystem.Remove(this.TDe), this.TDe = void 0)
    }
    OnClear() {
        return this._1o(), !0
    }
}
exports.PhantomInteractModel = PhantomInteractModel;
//# sourceMappingURL=PhantomInteractModel.js.map