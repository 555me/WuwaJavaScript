"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeInstanceData = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
StringUtils_1 = require("../../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
UiManager_1 = require("../../../../../Ui/UiManager");
ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
RoverlikeDialogLogic_1 = require("../RoverlikeDialogLogic");
RoverlikeGainEntry_1 = require("./RoverlikeGainEntry");
RoverlikeLootGainEntry_1 = require("./RoverlikeLootGainEntry");
class RoverlikeInstanceData
{
    constructor()
    {
        this.RoadTypeId = 0;
        this.RoadLayerIndexList = [];
        this.nCv = 0;
        this.sCv = 0;
        this.aCv = 0;
        this.hCv = 0;
        this.lCv = new Map;
        this._Cv = new Map;
        this.uCv = new Map;
        this.AQ = new Map;
        this.qvv = new Map;
        this.RoleType = 0;
        this.zOg = new RoverlikeDialogLogic_1.RoverlikeDialogLogic;
        this.pwy = new Map
    }
    get CurLayer()
    {
        return this.nCv
    }
    get MaxLayer()
    {
        return this.sCv
    }
    get CurRoomId()
    {
        return this.aCv
    }
    get CurRoomTypeId()
    {
        return this.hCv
    }
    static Create()
    {
        return new RoverlikeInstanceData
    }
    InitFromNotify(t)
    {
        if (this.Clear(), t.Vmv)
            for (const e of t.Vmv) this.qvv.set(e.w5n, Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainBless);
        this.lCv.set(e.w5n, new RoverlikeGainEntry_1.RoverlikeGainEntry(e));
        if (t.Hmv)
            for (const r of t.Hmv) this.qvv.set(r.w5n, Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainRoleEnhance);
        this._Cv.set(r.w5n, new RoverlikeGainEntry_1.RoverlikeGainEntry(r));
        if (t.jmv)
            for (const i of t.jmv) this.qvv.set(i.w5n, Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainLootItem);
        this.uCv.set(i.w5n, new RoverlikeLootGainEntry_1.RoverlikeLootGainEntry(i));
        if (t.mOs)
            for (const o of t.mOs) this.qvv.set(o.w5n, Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainItem);
        this.AQ.set(o.w5n, new RoverlikeGainEntry_1.RoverlikeGainEntry(o));
        this.RoleType = t.qoy;
        this.O9v(t.I5v)
    }
    O9v(t)
    {
        this.RoadTypeId = t;
        var e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetRoadByRoadType(t);
        let r = -1;
        for (let t = 0; t < e.length; t++)
        {
            var i = e[t];
            i.Floor !== r && (r = i.Floor; this.RoadLayerIndexList.push(t))
        }
    }
    UpdateRoomUpdateInfo(t)
    {
        this.nCv = t.iqs;
        this.sCv = t.rqs;
        this.aCv = t.Vy_;
        this.hCv = t.Amv, Log_1.Log.CheckInfo() && Log_1.Log.Info("Roverlike", 38, "[俯视角肉鸽] 房间信息变更", ["RoomId";
this.aCv], ["RoomTypeId";
this.hCv], ["Progress";
this.nCv + "/" + this.sCv])
    }
    Clear()
    {
        this.lCv.clear();
        this._Cv.clear();
        this.uCv.clear();
        this.AQ.clear();
        this.pwy.clear();
        this.StopAudio()
    }
    PlayBlessRoleVoice(t)
    {
        var e;
        r = this.vwy(t);
        void 0 !== r && (e = ConfigManager_1.ConfigManager.RoleFavorConfig.GetFavorWordConfigById(r)) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Roverlike", 38, "[俯视角肉鸽] 祝福角色语音播放", ["RoleId", t], ["VoiceId", r]); t = e.Voice, StringUtils_1.StringUtils.IsEmpty(t) || this.PlayAudio(t))
    }
    vwy(t)
    {
        let e = this.pwy.get(t);
        if (!e || 0 === e.length)
        {
            var r = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessRoleConfig(t)?.BlessVoice;
            if (!r || 0 === r.length) return;
            e = [];
            for (const i of r) e.push(i);
            this.pwy.set(t, e)
        }
        r = Math.floor(Math.random() * e.length);
        t = e[r];
        return e.splice(r, 1), t
    }
    PlayAudio(t, e)
    {
        this.zOg.PlayAudio(t, e)
    }
    StopAudio()
    {
        this.zOg.Stop()
    }
    ApplyGainDataUpdate(t)
    {
        for (const h of t.Jmv)
        {
            var e = this.qvv.get(h);
            this.GetGainMapByType(e)?.delete(h);
            this.qvv.delete(h)
        }
        for (const l of t.gIc)
        {
            var r = l.h5n;
            i = this.GetGainMapByType(r);
            o = this.Ovv(l, r);
            i?.set(l.w5n, o);
            this.qvv.set(l.w5n, r);
            this.JTy(o)
        }
        for (const c of t.CIc)
        {
            var n = this.qvv.get(c.w5n);
            s = this.GetGainMapByType(n);
            a = s?.get(c.w5n);
            n = this.Ovv(c, n);
            s?.set(c.w5n, n);
            this.Cuy(a, n)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoverlikeGainDataUpdate)
    }
    JTy(t)
    {
        var e;
        t.Type === Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainBless && (e = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetBlessConfig(t.ConfigId)) && !StringUtils_1.StringUtils.IsEmpty(e.TriggerRoleInfo) && UiManager_1.UiManager.OpenView("RoverlikeRoleBlessingTips", t)
    }
    Cuy(t, e)
    {
        t && e.Type === Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainLootItem && e.ConfigId === t.ConfigId && (e = e).LootLv > t.LootLv && UiManager_1.UiManager.OpenView("RoverlikeLootTipsView", e)
    }
    Ovv(t, e)
    {
        return new(e === Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainLootItem ? RoverlikeLootGainEntry_1.RoverlikeLootGainEntry : RoverlikeGainEntry_1.RoverlikeGainEntry)(t)
    }
    GetGainMapByType(t)
    {
        switch (t)
        {
            case Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainBless:
                return this.lCv;
            case Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainRoleEnhance:
                return this._Cv;
            case Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainLootItem:
                return this.uCv;
            case Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainItem:
                return this.AQ;
            default:
                return
        }
    }
    GetGainByIncId(t)
    {
        switch (this.qvv.get(t))
        {
            case Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainBless:
                return this.lCv.get(t);
            case Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainRoleEnhance:
                return this._Cv.get(t);
            case Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainLootItem:
                return this.uCv.get(t);
            case Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainItem:
                return this.AQ.get(t);
            default:
                return
        }
    }
    GetBlessList()
    {
        return Array.from(this.lCv.values())
    }
    GetSameSlotIdBless(t)
    {
        t = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(t);
        if (t && 0 !== t.SlotId)
        {
            var e = t.SlotId;
            if ((ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()?.GetParamConfig()?.SlotList ?? []).includes(e))
                for (const i of this.lCv.values())
                {
                    var r = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(i.ConfigId);
                    if (r && r.SlotId === e) return i
                }
        }
    }
    GetRoleEnhanceList()
    {
        return Array.from(this._Cv.values())
    }
    GetLootItemList()
    {
        return Array.from(this.uCv.values())
    }
    GetItemList()
    {
        return Array.from(this.AQ.values())
    }
    GetGainCountByType(t)
    {
        t = this.GetGainMapByType(t);
        return t ? t.size : 0
    }
    static rLy(t, e)
    {
        switch (e)
        {
            case Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainBless:
                return ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(t)?.Quality ?? 0;
            case Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainItem:
                return ConfigManager_1.ConfigManager.RoverlikeConfig.GetItemConfig(t)?.Quality ?? 0;
            default:
                return 0
        }
    }
    static SortGainEntryList(t)
    {
        t.sort((t, e) =>
        {
            var r = RoverlikeInstanceData.rLy(t.ConfigId, t.Type);
            i = RoverlikeInstanceData.rLy(e.ConfigId, e.Type);
            return r !== i ? i - r : t.ItemRemainingRooms !== e.ItemRemainingRooms ? e.ItemRemainingRooms - t.ItemRemainingRooms : t.ConfigId - e.ConfigId
        })
    }
    static SortGainConfigIds(t, o)
    {
        t = [...t];
        return t.sort((t, e) =>
        {
            var r = RoverlikeInstanceData.rLy(t, o);
            i = RoverlikeInstanceData.rLy(e, o);
            return r !== i ? i - r : t - e
        }), t
    }
}
exports.RoverlikeInstanceData = RoverlikeInstanceData;
//# sourceMappingURL=RoverlikeInstanceData.js.map
