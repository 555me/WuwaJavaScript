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
        this.lcv = 0;
        this._cv = 0;
        this.ucv = 0;
        this.ccv = 0;
        this.dcv = new Map;
        this.mcv = new Map;
        this.gcv = new Map;
        this.AQ = new Map;
        this.wgv = new Map;
        this.RoleType = 0;
        this.zOg = new RoverlikeDialogLogic_1.RoverlikeDialogLogic;
        this.Iry = new Map
    }
    get CurLayer()
    {
        return this.lcv
    }
    get MaxLayer()
    {
        return this._cv
    }
    get CurRoomId()
    {
        return this.ucv
    }
    get CurRoomTypeId()
    {
        return this.ccv
    }
    static Create()
    {
        return new RoverlikeInstanceData
    }
    InitFromNotify(t)
    {
        if (this.Clear(), t.m_v)
            for (const e of t.m_v) this.wgv.set(e.w5n, Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainBless);
        this.dcv.set(e.w5n, new RoverlikeGainEntry_1.RoverlikeGainEntry(e));
        if (t.g_v)
            for (const r of t.g_v) this.wgv.set(r.w5n, Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainRoleEnhance);
        this.mcv.set(r.w5n, new RoverlikeGainEntry_1.RoverlikeGainEntry(r));
        if (t.f_v)
            for (const i of t.f_v) this.wgv.set(i.w5n, Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainLootItem);
        this.gcv.set(i.w5n, new RoverlikeLootGainEntry_1.RoverlikeLootGainEntry(i));
        if (t.mOs)
            for (const o of t.mOs) this.wgv.set(o.w5n, Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainItem);
        this.AQ.set(o.w5n, new RoverlikeGainEntry_1.RoverlikeGainEntry(o));
        this.RoleType = t.O7v;
        this.P2v(t.gxv)
    }
    P2v(t)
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
        this.lcv = t.iqs;
        this._cv = t.rqs;
        this.ucv = t.Vy_;
        this.ccv = t.r_v, Log_1.Log.CheckInfo() && Log_1.Log.Info("Roverlike", 38, "[俯视角肉鸽] 房间信息变更", ["RoomId";
this.ucv], ["RoomTypeId";
this.ccv], ["Progress";
this.lcv + "/" + this._cv])
    }
    Clear()
    {
        this.dcv.clear();
        this.mcv.clear();
        this.gcv.clear();
        this.AQ.clear();
        this.Iry.clear();
        this.StopAudio()
    }
    PlayBlessRoleVoice(t)
    {
        var e;
        r = this.Try(t);
        void 0 !== r && (e = ConfigManager_1.ConfigManager.RoleFavorConfig.GetFavorWordConfigById(r)) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Roverlike", 38, "[俯视角肉鸽] 祝福角色语音播放", ["RoleId", t], ["VoiceId", r]); t = e.Voice, StringUtils_1.StringUtils.IsEmpty(t) || this.PlayAudio(t))
    }
    Try(t)
    {
        let e = this.Iry.get(t);
        if (!e || 0 === e.length)
        {
            var r = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessRoleConfig(t)?.BlessVoice;
            if (!r || 0 === r.length) return;
            e = [];
            for (const i of r) e.push(i);
            this.Iry.set(t, e)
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
        for (const h of t.I_v)
        {
            var e = this.wgv.get(h);
            this.GetGainMapByType(e)?.delete(h);
            this.wgv.delete(h)
        }
        for (const l of t.gIc)
        {
            var r = l.h5n;
            i = this.GetGainMapByType(r);
            o = this.bgv(l, r);
            i?.set(l.w5n, o);
            this.wgv.set(l.w5n, r);
            this.qiy(o)
        }
        for (const c of t.CIc)
        {
            var n = this.wgv.get(c.w5n);
            s = this.GetGainMapByType(n);
            a = s?.get(c.w5n);
            n = this.bgv(c, n);
            s?.set(c.w5n, n);
            this.h$v(a, n)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoverlikeGainDataUpdate)
    }
    qiy(t)
    {
        var e;
        t.Type === Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainBless && (e = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetBlessConfig(t.ConfigId)) && !StringUtils_1.StringUtils.IsEmpty(e.TriggerRoleInfo) && UiManager_1.UiManager.OpenView("RoverlikeRoleBlessingTips", t)
    }
    h$v(t, e)
    {
        t && e.Type === Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainLootItem && e.ConfigId === t.ConfigId && (e = e).LootLv > t.LootLv && UiManager_1.UiManager.OpenView("RoverlikeLootTipsView", e)
    }
    bgv(t, e)
    {
        return new(e === Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainLootItem ? RoverlikeLootGainEntry_1.RoverlikeLootGainEntry : RoverlikeGainEntry_1.RoverlikeGainEntry)(t)
    }
    GetGainMapByType(t)
    {
        switch (t)
        {
            case Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainBless:
                return this.dcv;
            case Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainRoleEnhance:
                return this.mcv;
            case Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainLootItem:
                return this.gcv;
            case Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainItem:
                return this.AQ;
            default:
                return
        }
    }
    GetGainByIncId(t)
    {
        switch (this.wgv.get(t))
        {
            case Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainBless:
                return this.dcv.get(t);
            case Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainRoleEnhance:
                return this.mcv.get(t);
            case Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainLootItem:
                return this.gcv.get(t);
            case Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainItem:
                return this.AQ.get(t);
            default:
                return
        }
    }
    GetBlessList()
    {
        return Array.from(this.dcv.values())
    }
    GetSameSlotIdBless(t)
    {
        t = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(t);
        if (t && 0 !== t.SlotId)
        {
            var e = t.SlotId;
            if ((ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()?.GetParamConfig()?.SlotList ?? []).includes(e))
                for (const i of this.dcv.values())
                {
                    var r = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(i.ConfigId);
                    if (r && r.SlotId === e) return i
                }
        }
    }
    GetRoleEnhanceList()
    {
        return Array.from(this.mcv.values())
    }
    GetLootItemList()
    {
        return Array.from(this.gcv.values())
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
    static loy(t, e)
    {
        switch (e)
        {
            case Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainBless:
                return ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(t)?.Quality ?? 0;
            case Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainItem:
                return ConfigManager_1.ConfigManager.RoverlikeConfig.GetItemConfig(t)?.Quality ?? 0;
            default:
                return 0
        }
    }
    static SortGainEntryList(t)
    {
        t.sort((t, e) =>
        {
            var r = RoverlikeInstanceData.loy(t.ConfigId, t.Type);
            i = RoverlikeInstanceData.loy(e.ConfigId, e.Type);
            return r !== i ? i - r : t.ItemRemainingRooms !== e.ItemRemainingRooms ? e.ItemRemainingRooms - t.ItemRemainingRooms : t.ConfigId - e.ConfigId
        })
    }
    static SortGainConfigIds(t, o)
    {
        t = [...t];
        return t.sort((t, e) =>
        {
            var r = RoverlikeInstanceData.loy(t, o);
            i = RoverlikeInstanceData.loy(e, o);
            return r !== i ? i - r : t - e
        }), t
    }
}
exports.RoverlikeInstanceData = RoverlikeInstanceData;
//# sourceMappingURL=RoverlikeInstanceData.js.map
