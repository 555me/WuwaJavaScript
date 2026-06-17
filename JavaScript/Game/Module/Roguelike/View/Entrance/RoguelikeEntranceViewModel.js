"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeEntranceViewModel = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    TeamRoleSkillItem_1 = require("../../../RoleSelect/TeamRoleSkillItem"),
    RoguelikeEntriesGroupData_1 = require("../../Data/RoguelikeEntriesGroupData"),
    RoguelikeEntryData_1 = require("../../Data/RoguelikeEntryData"),
    RoguelikeDefine_1 = require("../../Define/RoguelikeDefine");
class RoguelikeEntranceViewModel {
    constructor() {
        this.InstanceId = 0, this.EntriesDataGroupMap = new Map, this.EntriesDataGroupList = [], this
            .CurrentSelectEntryData = void 0, this.r2C = [0, 0], this.o2C = -1, this.OnClickEntry = void 0, this
            .LZC = new Set, this.FormationIdList = [], this.VisibleRoleList = [], this.ValidRoleList = [], this
            .RoleId2ValidRoleId = new Map, this.RoleTrialId2ValidRoleId = new Map, this.RoleShowLevel = 0, this
            .ShowNewUnlockRole = !1, this.GetSupportCustomSkillShowData = e => {
                var t = new Array,
                    e = this.RoleId2ValidRoleId.get(e) ?? this.RoleTrialId2ValidRoleId.get(e) ?? 0;
                if (!e) return [];
                e = ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRogueCharacterConfig(e);
                if (!e) return [];
                for (const o of e.SupportSkillList) {
                    var r, i = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueSkillConfig(o);
                    i && ((r = new TeamRoleSkillItem_1.TeamRoleSkillData)
                        .SkillName = i.SkillName, r.SkillIcon = i.Icon, r.SkillTypeText = MultiTextLang_1
                        .configMultiTextLang.GetLocalTextNew(i.SkillTypeText), r.SkillDesc = i.SkillDesc, r
                        .SkillDescNum = i.SkillDescParam, r.SkillResume = i.SkillResume, r.SkillResumeNum = i
                        .SkillResumeParam, t.push(r))
                }
                return t
            }
    }
    async InitAsync(e) {
        this.InstanceId = e;
        var t, e = await ControllerHolder_1.ControllerHolder.RoguelikeController.RoguelikeInstExtraInfoRequest();
        e ? 1 !== (t = e.GxC.FxC.filter(e => e.r6n === this.InstanceId))
            .length ? Log_1.Log.CheckError() && Log_1.Log.Error("Roguelike", 37,
                "RoguelikeInstExtraInfoRequest失败,不存在对应副本信息", ["InstanceId", this.InstanceId]) : (this.n2C(t[0], e
                .GxC.Sxs), this.s2C(t[0])) : Log_1.Log.CheckError() && Log_1.Log.Error("Roguelike", 37,
                "RoguelikeInstExtraInfoRequest失败,RoguelikeEntranceView界面初始化失败")
    }
    get CurrentEntriesGroupIndex() {
        return this.o2C
    }
    set CurrentEntriesGroupIndex(t) {
        var e;
        if (this.EntriesDataGroupList[t].IsUnlock) {
            this.o2C = t, this.bZC();
            for (let e = 0; e < this.EntriesDataGroupList.length; e++) this.EntriesDataGroupList[e].IsActive = e <=
                t, this.EntriesDataGroupList[e].IsFocus = e === this.o2C;
            let e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .RoguelikeInstanceSelectGroupIndex);
            (e = void 0 === e ? new Map : e)
            .set(this.InstanceId, this.CurrentEntriesGroupIndex), LocalStorage_1.LocalStorage.SetPlayer(
                LocalStorageDefine_1.ELocalStoragePlayerKey.RoguelikeInstanceSelectGroupIndex, e)
        } else e = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueInstConfig(this.InstanceId),
            ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(e.UnlockTips.get(this
                .EntriesDataGroupList[t].Id))
    }
    get CurrentEntriesGroupData() {
        return this.EntriesDataGroupList[this.CurrentEntriesGroupIndex]
    }
    get IsReduceMultiplierAvailable() {
        return this.CurrentEntriesGroupIndex > this.r2C[0]
    }
    get IsAddMultiplierAvailable() {
        return this.CurrentEntriesGroupIndex < this.r2C[1]
    }
    SetCurrentSelectEntryData(e) {
        this.CurrentSelectEntryData = e
    }
    s2C(e) {
        var t = e.VxC,
            r = e.jxC,
            e = e.HxC,
            e = (this.r2C = [t.indexOf(e[0]), t.indexOf(e.at(-1))], LocalStorage_1.LocalStorage.GetPlayer(
                    LocalStorageDefine_1.ELocalStoragePlayerKey.RoguelikeInstanceSelectGroupIndex)
                ?.get(this.InstanceId));
        let i = this.r2C[0],
            o = (void 0 !== e && r.includes(t.at(e) ?? -1) && e >= this.r2C[0] && e <= this.r2C[1] && (i = e), -1),
            a = !1;
        this.o2C = i;
        for (let e = 0; e < t.length; e++) {
            var n = t[e],
                s = new RoguelikeEntriesGroupData_1.RoguelikeEntriesGroupData,
                l = (s.Index = e, s.Id = n, s.IsUnlock = r.includes(n), s.IsActive = e <= i, s.IsFocus = e === i,
                    ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueHotEntryGroupConfig(n));
            if (l) {
                var h, g, f, u, _ = [
                    [l.Group1, 1, s.GroupDataListRow1],
                    [l.Group2, 2, s.GroupDataListRow2],
                    [l.Group3, 3, s.GroupDataListRow3]
                ];
                if (s.IsActive) {
                    let e = 0;
                    for (const M of [l.Group3, l.Group2, l.Group1]) 0 !== M.length && (h = M.length - 1, e <= h) &&
                        (e = h, o = M[h])
                } else if (!a) {
                    for (const d of [l.Group3, l.Group2, l.Group1]) 0 !== d.length && (o = d[0]);
                    a = !0
                }
                for ([g, f, u] of _)
                    for (const C of g) {
                        var c, v = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueHotEntryConfig(C);
                        v && ((c = new RoguelikeEntryData_1.RoguelikeEntryData)
                            .Id = C, c.GroupId = n, c.Type = f, c.OverviewId = v.OverviewId, c.OverviewParam = v
                            .OverviewShowParam, u.push(c), C === o) && (this.CurrentSelectEntryData = c)
                    }
                this.EntriesDataGroupMap.set(n, s), this.EntriesDataGroupList.push(s)
            }
        }
        this.bZC()
    }
    GetEntryDataActiveState(e) {
        e = this.EntriesDataGroupMap.get(e.GroupId);
        return void 0 !== e && e.IsActive
    }
    HasMultiAvailableEntriesGroup() {
        let t = 0;
        for (let e = this.r2C[0]; e <= this.r2C[1]; e++)
            if (this.EntriesDataGroupList[e].IsUnlock) {
                if (0 < t) return !0;
                t++
            } return !1
    }
    bZC() {
        this.LZC.clear();
        for (let e = 0; e <= this.CurrentEntriesGroupIndex; e++)
            for (const t of this.EntriesDataGroupList[e].GetAllEntryDataList()) this.LZC.add(t.OverviewId)
    }
    GetOverviewIdActiveState(e) {
        return this.LZC.has(e)
    }
    GetEntriesOverviewIdList() {
        var t = new Set;
        for (let e = 0; e <= this.r2C[1]; e++)
            for (const r of this.EntriesDataGroupList[e].GetAllEntryDataList()) t.add(r.OverviewId);
        return Array.from(t)
            .sort((e, t) => {
                e = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueHotEntryOverviewConfig(e), t =
                    ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueHotEntryOverviewConfig(t);
                return e.SortId - t.SortId
            })
    }
    GetEntriesOverviewIdParam(t) {
        let r = [];
        for (let e = 0; e <= this.CurrentEntriesGroupIndex; e++)
            for (const i of this.EntriesDataGroupList[e].GetAllEntryDataList())
                if (t === i.OverviewId)
                    if (0 === r.length) r = Array.from(i.OverviewParam);
                    else
                        for (let e = 0; e < r.length && e < i.OverviewParam.length; e++) r[e] += i.OverviewParam[e];
        return r
    }
    GetEntriesOverviewIdCount(t) {
        let r = 0;
        for (let e = 0; e <= this.CurrentEntriesGroupIndex; e++)
            for (const i of this.EntriesDataGroupList[e].GetAllEntryDataList()) t === i.OverviewId && r++;
        return r
    }
    n2C(e, t) {
        this.VisibleRoleList = e.$xC, this.ValidRoleList = t.filter(e => this.VisibleRoleList.includes(e)), this
            .RoleShowLevel = e.KxC;
        for (const i of this.ValidRoleList) {
            var r = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueCharacterConfig(i);
            r ? (this.RoleId2ValidRoleId.set(r.RoleId, i), this.RoleTrialId2ValidRoleId.set(r.TrialRoleId, i)) :
                Log_1.Log.CheckError() && Log_1.Log.Error("Roguelike", 37,
                    "RoguelikeEntranceViewModel初始化失败,角色配置不存在", ["RogueRoleId", i])
        }
        this.a2C(), this.ShowNewUnlockRole = this.HasNewUnlockRoleId()
    }
    a2C() {
        this.FormationIdList = new Array(RoguelikeDefine_1.ROGUELIKE_FORMATION_COUNT)
            .fill(0);
        var t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .RoguelikeFormationIdList);
        if (void 0 !== t) {
            for (let e = 0; e < t.length; e++) {
                var r, i, o = t[e];
                0 !== o && (i = this.RoleId2ValidRoleId.has(o), r = this.RoleTrialId2ValidRoleId.has(o), i || r ?
                    ModelManager_1.ModelManager.RoleModel.IsMainRole(o) ? o !== ModelManager_1.ModelManager
                    .RoleModel.GetCurSelectMainRoleId() && (t[e] = 0) : r && !i && (r = this
                        .RoleTrialId2ValidRoleId.get(o), i = ConfigManager_1.ConfigManager.RoguelikeConfig
                        .GetRogueCharacterConfig(r)) && void 0 !== (o = ModelManager_1.ModelManager.RoleModel
                        .GetRoleInstanceById(i.RoleId)) && (t[e] = o.GetRoleId()) : t[e] = 0)
            }
            this.FormationIdList = t
        }
    }
    CacheRoleSelect() {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RoguelikeFormationIdList,
            this.FormationIdList)
    }
    GetFormationRoleDataList() {
        var e = new Set;
        for (const r of this.ValidRoleList) {
            var t = ModelManager_1.ModelManager.RoguelikeModel.GetRoguelikeRoleData(r);
            void 0 === t || ModelManager_1.ModelManager.RoleModel.IsMainRole(t.GetRoleId()) && t.IsTrialRole() || e
                .add(t)
        }
        return Array.from(e)
    }
    HasNewUnlockRoleId() {
        var e = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg
            .Proto_RoguelikeNewCharacterUnlock);
        for (const r of this.ValidRoleList) {
            var t = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueCharacterConfig(r);
            if (t && (0 !== t.UnlockInst && !e.Has(r))) return !0
        }
        return !1
    }
    CacheNewUnlockRoleId() {
        var e = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg
            .Proto_RoguelikeNewCharacterUnlock);
        for (const r of this.ValidRoleList) {
            var t = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueCharacterConfig(r);
            !t || 0 === t.UnlockInst || e.Has(r) || e.Add(r)
        }
        this.ShowNewUnlockRole = !1
    }
    GetNewUnlockEntriesGroupId() {
        var t = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueInstConfig(this.InstanceId);
        if (t.FirstReadEntrys && 0 !== t.FirstReadEntrys.length) {
            var r = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg
                    .Proto_RoguelikeNewEntriesGroupUnlock),
                i = r.Has(this.InstanceId) ? r.Get(this.InstanceId) ?? 0 : 0;
            if (0 === i) return t = t.FirstReadEntrys, r.Set(this.InstanceId, t[1]), [t[0], t[1]];
            let e = -1;
            for (const o of this.EntriesDataGroupList) o.IsUnlock && (e = o.Id);
            return -1 !== e && i !== e ? (r.Set(this.InstanceId, e), [i, e]) : void 0
        }
    }
}
exports.RoguelikeEntranceViewModel = RoguelikeEntranceViewModel;
//# sourceMappingURL=RoguelikeEntranceViewModel.js.map
