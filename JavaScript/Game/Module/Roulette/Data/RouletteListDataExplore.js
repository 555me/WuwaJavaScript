"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RouletteListDataExplore = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    GameplayTagUtils_1 = require("../../../../Core/Utils/GameplayTagUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RouletteMainViewProxy_1 = require("../ViewProxy/RouletteMainViewProxy"),
    RouletteDefine_1 = require("./RouletteDefine"),
    RouletteListDataBase_1 = require("./RouletteListDataBase");
class RouletteListDataExplore extends RouletteListDataBase_1.RouletteListDataBase {
    constructor() {
        super(...arguments), this.UGm = [
                [
                    [1], 4, 0
                ],
                [
                    [2], 5, 0
                ],
                [
                    [3], 6, 0
                ],
                [
                    [4], 7, 0
                ],
                [
                    [5], 8, 0
                ],
                [
                    [6], 9, 0
                ],
                [
                    [7], 10, 0
                ],
                [
                    [8], 11, 2
                ]
            ], this.RouletteType = 0, this.Priority = 10, this.xGm = void 0, this.BGm = [], this.kGm = [], this
            .cB_ = new Map, this.uB_ = void 0, this.qGm = [], this.OGm = 0, this.GGm = 0, this.xie = (e, t) => {
                this.StopListenRelatedTags(), this.FGm(e)
            }, this._B_ = (e, t) => {
                var i, r;
                this.xGm?.Entity?.GetComponent(209) && (i = this.BGm, (r = this.kGm)[i.indexOf(e)] = t, this
                    .L5_(i, r))
            }
    }
    GetRouletteIdList() {
        return this.IsRouletteReplace() ? this.qGm : this.RouletteIdListServer
    }
    GetExtraItemId() {
        return this.IsRouletteReplace() ? this.OGm : this.ExtraItemIdServer
    }
    GetEquipExploreSkillId() {
        return this.EquipExploreSkillIdServer
    }
    Init() {
        this.gB_(), this.sCe()
    }
    Clear() {
        this.aCe()
    }
    UpdateData(e) {
        this.RouletteIdListServer = e.KHn;
        var t = this.rfo(),
            i = (this.ExtraItemIdServer = e.QHn, this.rfo());
        i ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSpecialItemUpdate, this
        .GetExtraItemId()) : t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSpecialItemUpdate,
                void 0), this.EquipExploreSkillIdServer = e.$Ps, 0 === this.ExtraItemIdServer && 3001 === this
            .EquipExploreSkillIdServer ? ((i = this.GetRouletteListSaveData())
                .EquipExploreSkillId = 3002, ControllerHolder_1.ControllerHolder.RouletteController
                .SaveRouletteDataRequest(i)) : 0 !== this.ExtraItemIdServer && 3002 === this
            .EquipExploreSkillIdServer && ((t = this.GetRouletteListSaveData())
                .EquipExploreSkillId = 3001, ControllerHolder_1.ControllerHolder.RouletteController
                .SaveRouletteDataRequest(t))
    }
    IsActivate() {
        return !0
    }
    sCe() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this.xie)
    }
    aCe() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.xie)
    }
    SetExtraItemIdReplace(e) {
        return !!this.IsRouletteReplace() && (this.OGm = e, !0)
    }
    IsRouletteReplace() {
        return !!this.uB_
    }
    IsRouletteOpen() {
        return ModelManager_1.ModelManager.FunctionModel.IsOpen(10026)
    }
    IsMainRouletteCanOpenView(e) {
        return ModelManager_1.ModelManager.RouletteModel.IsExploreRouletteOpen(e)
    }
    CreateAssemblyGridData() {
        var e = new Map;
        return e.set(0, this.efo()), e.set(2, this.sfo()), e
    }
    GetRouletteGridId(e, t, i) {
        switch (t) {
            case 0:
                return (i ? this.GetRouletteIdList() : this.RouletteIdListServer)
                    .at(e);
            case 2:
                return i ? this.GetExtraItemId() : this.ExtraItemIdServer
        }
    }
    GetRouletteMainViewProxy() {
        return new RouletteMainViewProxy_1.RouletteMainViewProxy
    }
    GetRouletteDataMap() {
        return this.UGm
    }
    gB_() {
        this.cB_.clear(), this.BGm.length = 0, this.kGm.length = 0;
        var e = [];
        for (const r of ConfigManager_1.ConfigManager.RouletteConfig.GetAllReplaceConfig())
            for (const o of r.TagsInForce) {
                var t, i = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(o);
                i ? (t = {
                    TagId: i,
                    SortId: r.Priority,
                    ReplaceId: r.Id
                }, e.push(t), this.cB_.set(i, r.Id)) : Log_1.Log.CheckError() && Log_1.Log.Error("Phantom",
                    37, "[ExploreRoulette] 探索工具轮盘替换配置Tag不存在,请检查配置", ["ReplaceId", r.Id], ["tagName", o])
            }
        e.sort((e, t) => e.SortId - t.SortId);
        for (const s of e) this.BGm.push(s.TagId), this.kGm.push(!1)
    }
    FGm(e) {
        var t = e?.Entity?.GetComponent(209),
            i = (this.StopListenRelatedTags(), this.BGm),
            r = this.kGm;
        for (let e = 0; e < i.length; e++) {
            var o = i[e];
            t?.AddTagAddOrRemoveListener(o, this._B_), r[e] = t?.HasTag(o) ?? !1
        }
        this.xGm = e, this.L5_(i, r)
    }
    StopListenRelatedTags() {
        var e = this.xGm;
        if (e) {
            var t = e.Entity?.GetComponent(209);
            if (t)
                for (const i of this.BGm) t.RemoveTagAddOrRemoveListener(i, this._B_);
            this.xGm = void 0
        }
    }
    L5_(t, i) {
        for (let e = 0; e < i.length; e++) {
            var r;
            if (i[e]) return r = t[e], void this.NGm(r)
        }
        this.VGm()
    }
    NGm(t) {
        t = this.cB_.get(t);
        if (this.uB_ !== t) {
            this.uB_ = t;
            var t = ConfigManager_1.ConfigManager.RouletteConfig.GetReplaceConfigById(t),
                i = (this.qGm.length = 0, this.qGm.push(...t.RouletteSkillIdList.slice(0, RouletteDefine_1
                    .ROULETTE_NUM)), this.qGm.length);
            for (let e = 0; e < RouletteDefine_1.ROULETTE_NUM - i; e++) this.qGm.push(0);
            let e = t.RouletteItemId;
            !e || 0 < ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e) || (e = 0), this
                .OGm = e, this.GGm = this.EquipExploreSkillIdServer;
            t = t.ReplaceSkillId;
            t && this.IsFirstExplorePriority() && (ModelManager_1.ModelManager.ExploreModel.SetExploreSkillId(t,
                    0, "ActiveReplaceConfig"), ControllerHolder_1.ControllerHolder.RouletteController
                .ExploreSkillSetRequest(t, void 0, !0)), Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom",
                37, "[ExploreRoulette] 进入替换模式", ["ReplaceId", this.uB_], ["ReplaceSkillId", t], [
                    "ReplaceItemId", e
                ], ["RestoreSkillId", this.GGm])
        }
    }
    VGm() {
        var e;
        this.uB_ && (this.uB_ = void 0, (e = this.GGm) && this.IsFirstExplorePriority() && (ModelManager_1
            .ModelManager.ExploreModel.SetExploreSkillId(e, 0, "DisActiveReplaceConfig"),
            ControllerHolder_1.ControllerHolder.RouletteController.ExploreSkillSetRequest(e, void 0, !0)
            ), Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom", 37, "[ExploreRoulette] 退出替换模式", [
            "RestoreSkillId", e
        ]), this.GGm = 0)
    }
    rfo() {
        return !!this.GetExtraItemId() && ControllerHolder_1.ControllerHolder.SpecialItemController
            .IsSpecialItem(this.GetExtraItemId())
    }
    efo() {
        var e, t, i, r = [];
        for ([e, t] of ModelManager_1.ModelManager.RouletteModel.UnlockExploreSkillDataMap.entries()) t
            .RouletteType.includes(this.RouletteType) && t.CanAssemblyShow && ((i = new RouletteDefine_1
                    .AssemblyExploreGridData)
                .GridType = 0, i.IconPath = t.BackGround, i.Name = t.Name, i.Id = e, i.SortId = t.Sort.get(this
                    .RouletteType) ?? 0, r.push(i));
        return r.sort((e, t) => e.SortId - t.SortId), r
    }
    sfo() {
        var e = [];
        for (const o of ModelManager_1.ModelManager.InventoryModel.GetCommonItemByItemType(13)) {
            var t = ConfigManager_1.ConfigManager.SpecialItemConfig.GetConfig(o.GetConfigId());
            t && 0 === t.SpecialItemType && ((t = new RouletteDefine_1.AssemblyEquipItemGridData)
                .Id = o.GetConfigId(), t.GridType = 2, t.Name = o.GetConfig()
                .Name, t.ItemNum = o.GetCount(), t.ItemType = 13, t.SortId = o.GetSortIndex(), t.QualityId =
                o.GetQuality(), e.push(t))
        }
        var i = CommonParamById_1.configCommonParamById.GetIntArrayConfig("Roulette_EquipItem_ShowTypeList");
        for (const s of ModelManager_1.ModelManager.InventoryModel.GetCommonItemByItemType(1)) {
            var r = s.GetConfig()
                .ItemBuffType;
            i.includes(r) && ((r = new RouletteDefine_1.AssemblyEquipItemGridData)
                .Id = s.GetConfigId(), r.GridType = 2, r.Name = s.GetConfig()
                .Name, r.ItemNum = s.GetCount(), r.ItemType = 1, r.SortId = s.GetSortIndex(), r.QualityId =
                s.GetQuality(), e.push(r))
        }
        return e
    }
}
exports.RouletteListDataExplore = RouletteListDataExplore;
//# sourceMappingURL=RouletteListDataExplore.js.map
