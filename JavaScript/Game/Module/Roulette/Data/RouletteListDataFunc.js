"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RouletteListDataFunc = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RouletteMainViewProxy_1 = require("../ViewProxy/RouletteMainViewProxy"),
    RouletteDefine_1 = require("./RouletteDefine"),
    RouletteListDataBase_1 = require("./RouletteListDataBase");
class RouletteListDataFunc extends RouletteListDataBase_1.RouletteListDataBase {
    constructor() {
        super(...arguments), this.jGm = [
                [
                    [1], 4, 1
                ],
                [
                    [2], 5, 1
                ],
                [
                    [3], 6, 1
                ],
                [
                    [4], 7, 1
                ],
                [
                    [5], 8, 1
                ],
                [
                    [6], 9, 1
                ],
                [
                    [7], 10, 1
                ],
                [
                    [8], 11, 1
                ]
            ], this.Priority = 100, this.Bcc = void 0, this.kcc = [], this.Kbm = new Map, this.qGm = [], this
            .RouletteType = 1, this.nye = () => {
                var e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(),
                    t = void 0 !== this.Kbm.get(e);
                ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || t ? (t =
                    ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e)) && this.HGm(e, t
                    .InstSubType) : this.$Gm()
            }
    }
    GetRouletteIdList() {
        return this.IsRouletteReplace() ? this.qGm : this.RouletteIdListServer
    }
    GetExtraItemId() {
        return 0
    }
    GetEquipExploreSkillId() {
        return 0
    }
    IsActivate() {
        return !0
    }
    Init() {
        this.Gcc(), this.OnAddEvents()
    }
    Clear() {
        this.OnRemoveEvents()
    }
    IsRouletteReplace() {
        return !!this.Bcc
    }
    IsRouletteOpen() {
        return ModelManager_1.ModelManager.FunctionModel.IsOpen(10056)
    }
    IsMainRouletteCanOpenView(e) {
        return ModelManager_1.ModelManager.RouletteModel.IsFunctionRouletteOpen()
    }
    CreateAssemblyGridData() {
        var e = new Map;
        return e.set(1, this.ifo()), e
    }
    GetRouletteGridId(e, t, i) {
        if (1 === t) return (i ? this.GetRouletteIdList() : this.RouletteIdListServer)
            .at(e)
    }
    GetRouletteMainViewProxy() {
        return new RouletteMainViewProxy_1.RouletteMainViewProxy
    }
    GetRouletteDataMap() {
        return this.jGm
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye)
    }
    Gcc() {
        this.kcc.length = 0, this.Kbm.clear();
        for (const e of ConfigManager_1.ConfigManager.RouletteConfig.GetAllFuncReplaceConfig())
            if (0 < e.InstIdList.length)
                for (const t of e.InstIdList) this.Kbm.set(t, e.Id);
            else 0 !== e.InstSubType && this.kcc.push(e.InstSubType)
    }
    HGm(e, t) {
        let i = void 0,
            n = 0;
        e = this.Kbm.get(e);
        e ? (i = ConfigManager_1.ConfigManager.RouletteConfig.GetFuncReplaceConfigById(e), n = e) : this.kcc
            .includes(t) && (i = ConfigManager_1.ConfigManager.RouletteConfig.GetFuncReplaceConfig(t), n = i
                ?.Id ?? 0), 0 !== n && i ? this.Bcc !== n && (this.Bcc = n, i.FuncMenuIdList.length !==
                RouletteDefine_1.ROULETTE_FUNCTION_IN_USE ? Log_1.Log.CheckError() && Log_1.Log.Error("Phantom",
                    37, "[FunctionRoulette] 替换配置功能轮盘Id数量错误", ["ReplaceId", n]) : (this.qGm.length = 0, this.qGm
                    .push(...i.FuncMenuIdList), Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom", 37,
                        "[FunctionRoulette] 功能轮盘进入替换模式", ["ReplaceId", this.Bcc]))) : this.$Gm()
    }
    $Gm() {
        this.Bcc && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom", 37, "[FunctionRoulette] 功能轮盘退出替换模式", [
            "LastReplaceId", this.Bcc
        ]), this.Bcc = void 0)
    }
    ifo() {
        var e, t, i, n = [];
        for ([e, t] of ModelManager_1.ModelManager.RouletteModel.UnlockFunctionDataMap.entries()) t
            .ShowInAssembly && ((i = new RouletteDefine_1.AssemblyFunctionGridData)
                .GridType = 1, i.IconPath = ConfigManager_1.ConfigManager.RouletteConfig
                .GetFuncMenuIconPathByConfig(t), i.Name = t.FuncName, i.Id = e, i.SortId = t.FuncMenuSequence, n
                .push(i));
        return n.sort((e, t) => e.SortId - t.SortId), n
    }
}
exports.RouletteListDataFunc = RouletteListDataFunc;
//# sourceMappingURL=RouletteListDataFunc.js.map
