"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityNewPlayerSupportData = void 0;
const MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RoleUtils_1 = require("../../../RoleUi/RoleUtils"),
    ActivityData_1 = require("../../ActivityData"),
    ActivityNewPlayerSupportTaskData_1 = require("./ActivityNewPlayerSupportTaskData");
class ActivityNewPlayerSupportData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.qkt = [], this.UOt = !1, this.zig = !1, this.HaveFinishCarnivalRole = 0, this
            .lVl = (e, t) => e.Id - t.Id
    }
    get AlreadyStartView() {
        return this.zig
    }
    set AlreadyStartView(e) {
        this.zig = e
    }
    get IsActivityFirstShow() {
        return this.UOt
    }
    get CurUseTrialRoleId() {
        return ModelManager_1.ModelManager.TrialRoleModel.GetCurUseTrialRole(2)
            ?.TrialRoleId
    }
    get CurUseTrialRoleData() {
        return ModelManager_1.ModelManager.TrialRoleModel.GetCurUseTrialRole(2)
    }
    OnInit(e) {
        this.UOt = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .ActivityNewPlayerSupportFirstShow) ?? !1
    }
    PhraseEx(e) {
        e = e.hpf;
        e && (this.jqf(e.zLf), this.$qf(e.nAu), this.Wqf(e.sRf, e.l_g), this.HaveFinishCarnivalRole = e.G8g,
            this.tJf(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnActivityNewPlayerSupportInfoUpdate))
    }
    Wqf(e, t) {
        RoleUtils_1.RoleUtils.IsTrialRole(e) && ModelManager_1.ModelManager.TrialRoleModel.SetCurUseTrialRole(e,
            t)
    }
    jqf(e) {
        var t, r, a = [],
            i = new Set;
        for (const n of e) {
            a.push({
                TrialRoleId: n._pf,
                IsUnlocked: !0
            });
            var o = ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleGroupId(n._pf);
            i.add(o)
        }
        for ([t, r] of ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleAllConfigByType(2)) i.has(
            t) || a.push({
                TrialRoleId: r[0].Id,
                IsUnlocked: !1
            });
        ModelManager_1.ModelManager.TrialRoleModel.AddTrialRoles(a)
    }
    $qf(e) {
        this.qkt = [], this.UpdateTaskData(e)
    }
    Qqf(e) {
        let t = this.GetTaskData(e);
        return t || (t = new ActivityNewPlayerSupportTaskData_1.ActivityNewPlayerSupportTaskData(e), this.qkt
            .push(t)), t
    }
    GetTaskDataList() {
        return this.qkt.sort(this.lVl), this.qkt
    }
    GetTaskData(t) {
        return this.qkt.find(e => e.Id === t)
    }
    GetCanReceiveTaskIdList() {
        const t = [];
        return this.qkt.forEach(e => {
            e.CanReceiveReward() && t.push(e.Id)
        }), t
    }
    GetTrialRoleList() {
        return ModelManager_1.ModelManager.TrialRoleModel.GetDataListByType(2)
    }
    GetTrialRoleByGroupId(e) {
        return ModelManager_1.ModelManager.TrialRoleModel.GetDataByGroupId(e)
    }
    UpdateCurUseTrialRole(e, t) {
        ModelManager_1.ModelManager.TrialRoleModel.SetCurUseTrialRole(e, t)
    }
    UpdateTaskData(e) {
        for (const t of e) {
            const e = this.Qqf(t.s5n);
            e.Refresh(t)
        }
    }
    UpdateActivatedTrialRole(e, t) {
        ModelManager_1.ModelManager.TrialRoleModel.SetGroupTrialRoleId(e, t)
    }
    GetDesc() {
        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(this.LocalConfig.Desc)
    }
    HasUnlockTrialRole() {
        for (const e of this.GetTrialRoleList())
            if (e.IsUnlocked()) return !0;
        return !1
    }
    GetFirstUnFinishMainQuestId() {
        return ModelManager_1.ModelManager.QuestNewModel.GetFirstShowQuestByType(1)
            ?.Id
    }
    GetExDataRedPointShowState() {
        return this.IsHasRewardRedPoint() || this.IsTrialRoleUpgradeRedPoint() || this
            .IsTrialRoleEntranceRedDot() || this.IsAdventureEntranceRedDot()
    }
    IsHasRewardRedPoint() {
        for (const e of this.qkt)
            if (e.CanReceiveReward()) return !0;
        return !1
    }
    IsTrialRoleUpgradeRedPoint() {
        for (const e of this.GetTrialRoleList())
            if (e.CanUpgrade()) return !0;
        return !1
    }
    IsTrialRoleEntranceRedDot() {
        return LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .NewPlayerSupportTrialRoleEntranceRedDot) ?? !1
    }
    IsAdventureEntranceRedDot() {
        return !LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .ActivityRegressAdventureRedDotCheckedInPeriod, !1)
    }
    SaveTrailRoleEntranceRedDot(e) {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .NewPlayerSupportTrialRoleEntranceRedDot, e), EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.OnActivityNewPlayerSupportEntranceRedDotUpdate), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    tJf() {
        void 0 === LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .ActivityNewPlayerSupportFirstShow) && LocalStorage_1.LocalStorage.SetPlayer(
            LocalStorageDefine_1.ELocalStoragePlayerKey.ActivityNewPlayerSupportFirstShow, !0)
    }
    RecordActivityFirstShow() {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .ActivityNewPlayerSupportFirstShow, !1)
    }
}
exports.ActivityNewPlayerSupportData = ActivityNewPlayerSupportData;
//# sourceMappingURL=ActivityNewPlayerSupportData.js.map
