"use strict";
var __decorate = this && this.__decorate || function (e, t, o, a)
{
    var r;
    i = arguments.length;
    s = i < 3 ? t : null === a ? a = Object.getOwnPropertyDescriptor(t, o) : a;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, o, a);
    else
        for (var p = e.length - 1; 0 <= p; p--)(r = e[p]) && (s = (i < 3 ? r(s) : 3 < i ? r(t, o, s) : r(t, o)) || s);
    return 3 < i && s && Object.defineProperty(t, o, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MapRogueModel = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Macro_1 = require("../../../Core/Preprocessor/Macro");
ConfigManager_1 = require("../../Manager/ConfigManager");
MapRogueDefine_1 = require("./MapRogueDefine");
MapRogueOpChangeEvent_1 = require("./Op/MapRogueOpChangeEvent");
MapRogueOpFallback_1 = require("./Op/MapRogueOpFallback");
MapRogueOpGotoLevelPlay_1 = require("./Op/MapRogueOpGotoLevelPlay");
MapRogueOpGridEvent_1 = require("./Op/MapRogueOpGridEvent");
MapRogueOpGridFocus_1 = require("./Op/MapRogueOpGridFocus");
MapRogueOpMove_1 = require("./Op/MapRogueOpMove");
MapRogueOpRoleBuffBondLinkId_1 = require("./Op/MapRogueOpRoleBuffBondLinkId");
MapRogueOpSelectView_1 = require("./Op/MapRogueOpSelectView");
MapRogueOpShowView_1 = require("./Op/MapRogueOpShowView");
MapRogueOpTeleport_1 = require("./Op/MapRogueOpTeleport");
SeedRandomUtil_1 = require("./Utils/SeedRandomUtil");
class MapRogueModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.GameInfo = void 0;
        this.GameOpList = [];
        this.GameOpMap = new Map;
        this.v01 = 0;
        this.Zvc = 0;
        this.Yb1 = 0;
        this.kHc = (e, t) => t.Priority - e.Priority;
        this.mmu = !1
    }
    RefreshGameInfo(e)
    {
        this.GameInfo || (this.GameInfo = new MapRogueDefine_1.MapRogueGameInfo);
        this.GameInfo.Refresh(e);
        this.v01 = e.CurrencyItemId;
        this.Zvc = e.RoleLevel;
        this.Yb1 = e.RoleMaxStar
    }
    ResetGameInfo()
    {
        this.GameInfo?.Clear();
        this.GameInfo = void 0;
        this.GameOpList.length = 0
    }
    GenerateOpList(e)
    {
        this.GameOpList.length = 0;
        for (const t of e) this.AddOpData(t, !1);
        this.GameOpList.sort(this.kHc);
        this.PrintAllOpList()
    }
    PrintAllOpList()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RogueBattle", 38, "[MapRogue] 指令队列打印开始", ["InBattle";
this.GameInfo?.InBattle]);
        for (let e = 0; e < this.GameOpList.length; e++)
        {
            var t = this.GameOpList[e];
            Log_1.Log.CheckInfo() && Log_1.Log.Info("RogueBattle", 38, "[MapRogue] 指令", ["Index", e], ["Data", t.ToString()])
        }
    }
    AddOpData(e; t = !0)
    {
        let o = void 0;
        switch (e.OEc)
        {
            case Protocol_1.Aki.Protocol.OEc.TJ_:
                o = new MapRogueOpMove_1.MapRogueOpMove(this.GameInfo?.PlayerGridIndex ?? 0);
                break;
            case Protocol_1.Aki.Protocol.OEc.Proto_ShowView:
                o = new MapRogueOpShowView_1.MapRogueOpShowView;
                break;
            case Protocol_1.Aki.Protocol.OEc.Proto_SelectView:
                o = new MapRogueOpSelectView_1.MapRogueOpSelectView;
                break;
            case Protocol_1.Aki.Protocol.OEc.Proto_GridEvent:
                o = new MapRogueOpGridEvent_1.MapRogueOpGridEvent;
                break;
            case Protocol_1.Aki.Protocol.OEc.Proto_RogueGotoLevelPlay:
                o = new MapRogueOpGotoLevelPlay_1.MapRogueOpGotoLevelPlay;
                break;
            case Protocol_1.Aki.Protocol.OEc.Proto_RollBuffBondLinkId:
                o = new MapRogueOpRoleBuffBondLinkId_1.MapRogueOpRoleBuffBondLinkId;
                break;
            case Protocol_1.Aki.Protocol.OEc.oR1:
                o = new MapRogueOpFallback_1.MapRogueOpFallback;
                break;
            case Protocol_1.Aki.Protocol.OEc.Proto_LightBlockByLocationEffect:
                o = new MapRogueOpGridFocus_1.MapRogueOpGridFocus;
                break;
            case Protocol_1.Aki.Protocol.OEc.Proto_MapTeleportByLocationEffect:
                o = new MapRogueOpTeleport_1.MapRogueOpTeleport;
                break;
            case Protocol_1.Aki.Protocol.OEc.Proto_ChangeEventByPos:
                o = new MapRogueOpChangeEvent_1.MapRogueOpChangeEvent
        }
        o && (o.Update(e; this.GameInfo); this.GameOpList.push(o); this.GameOpMap.set(e.w5n, o), t && this.GameOpList.sort(this.kHc), Log_1.Log.CheckInfo()) && Log_1.Log.Info("RogueBattle", 38, "[MapRogue] 新增指令", ["Index";
this.GameOpList.length - 1], ["Data", o.ToString()])
    }
    RemoveOpData(t)
    {
        var e;
        this.GameInfo && (e = this.GameOpMap.get(t)) && (e.Delete(this.GameInfo), -1 !== (e = this.GameOpList.findIndex(e => e.IncId === t)) && this.GameOpList.splice(e, 1); this.GameOpMap.delete(t), Log_1.Log.CheckInfo()) && Log_1.Log.Info("RogueBattle", 38, "[MapRogue] 删除指令", ["Index", e], ["IncId", t])
    }
    UpdateOpData(e)
    {
        var t = this.GameOpMap.get(e.w5n);
        t && (t.Update(e; this.GameInfo), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("RogueBattle", 38, "[MapRogue] 更新指令", ["Data", t.ToString()])
    }
    GetOpData(e)
    {
        return this.GameOpMap.get(e)
    }
    GetAllOpData()
    {
        return this.GameOpList
    }
    GetOpDataByType(t)
    {
        return this.GameOpList.filter(e => e.Type === t)
    }
    ExecuteOpData(e, t)
    {
        this.GameInfo && this.GameOpMap.get(e)?.Execute(this.GameInfo, t)
    }
    ExecuteOpDataList()
    {
        var e;
        this.GameInfo && (0 < this.GameOpList.length ? (e = this.GameOpList[this.GameOpList.length - 1]; this.GameInfo.GameStage = 2, e.StartExecute(this.GameInfo)) : this.GameInfo.GameStage = 1)
    }
    CreateMapGridDataList(t, e)
    {
        var o = new SeedRandomUtil_1.SeedRandomUtil;
        a = (o.SetSeed(e), []);
        for (let e = 0; e < t.length; e++)
        {
            var r = t[e];
            i = new MapRogueDefine_1.MapGridData;
            i.RefreshByServer(r);
            i.GridIndex = e;
            this.JGc(i, o), a.push(i)
        }
        return a
    }
    RefreshMapGridData(e, t)
    {
        var o, a;
        r = this.GameInfo.MapGrids.at(e);
        r && (o = r.GridTypeId; a = r.IsExplore, r.RefreshByServer(t), o !== r.GridTypeId && ((t = new SeedRandomUtil_1.SeedRandomUtil).SetSeed(this.GameInfo.RandomSeed); this.JGc(r, t)); this.GameInfo.RefreshGrid(e, a !== r.IsExplore))
    }
    JGc(e, t)
    {
        var o;
        a = ConfigManager_1.ConfigManager.MapRogueConfig.GetGridMapTypeConfigById(e.GridTypeId);
        a && (o = Array.from(a.GroundPath.values()); e.GroundPathIndex = t.WeightedRandom(o), (o = a.DecorationPath) && 0 < o.size ? (a = Array.from(o.values()); e.ExtraPathIndex = t.WeightedRandom(a)) : e.ExtraPathIndex = -1)
    }
    ShiftGetItemData()
    {
        if (this.GameInfo) return this.GameInfo.ShiftGetItemData()
    }
    GetRogueCurrencyItemId()
    {
        return this.v01
    }
    GetRogueRoleLevel()
    {
        return this.Zvc
    }
    SetRoleLevel(e)
    {
        this.Zvc = e
    }
    GetRogueRoleMaxStar()
    {
        return this.Yb1
    }
    GetExploredGridCount()
    {
        let e = 0;
        for (const t of this.GameInfo.MapGrids) e += t.IsExplore ? 1 : 0;
        return e
    }
    GetDebugMode()
    {
        return this.mmu
    }
    SetDebugMode(e)
    {
        this.mmu = e
    }
}
__decorate([Macro_1.MethodPruner], MapRogueModel.prototype, "GetDebugMode", null);
exports.MapRogueModel = MapRogueModel;
//# sourceMappingURL=MapRogueModel.js.map
