"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RegionalTerminalModel = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ModelBase_1 = require("../../../../Core/Framework/ModelBase");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../../Manager/ConfigManager");
RegionalTerminalActivityData_1 = require("./Data/RegionalTerminalActivityData");
RegionalTerminalFunctionData_1 = require("./Data/RegionalTerminalFunctionData");
RegionalTerminalDefine_1 = require("./RegionalTerminalDefine");
class RegionalTerminalModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.GroupDataMap = new Map;
        this.GameplayDataMap = new Map;
        this.G1g = new Map;
        this.F1g = 0;
        this.N1g = new Map;
        this.V1g = !1;
        this.Kvg = new Set;
        this.eJm = {

[0]: RegionalTerminalActivityData_1.RegionalTerminalActivityData,
            1: RegionalTerminalFunctionData_1.RegionalTerminalFunctionData
        };
        this.tJm = [];
        this.VNf = new Map;
        this.WNf = void 0;
        this.SortGameplayData = (e, t) =>
        {

            var i = this.IsGameplayPin(e.Id);
            return i !== this.IsGameplayPin(t.Id) || (i = !e.GetLockState()) != !t.GetLockState() ? i ? -1 : 1 : e.SortId !== t.SortId ? t.SortId - e.SortId : t.Id - e.Id
        }
    }
    get CurrentAreaMapGroupId()
    {

        return this.F1g
    }
    set CurrentAreaMapGroupId(e)
    {

        this.F1g !== (this.F1g = e) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Map", 37, "[RegionalTerminal] CurrentAreaMapGroupIdChanged", ["CurrentAreaMapGroupId", e]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AreaMapGroupIdChanged))
    }
    get CurrentUnlockAreaMapGroupId()
    {

        return this.Kvg.has(this.F1g) ? this.F1g : 0
    }
    OnInit()
    {

        for (const r of ConfigManager_1.ConfigManager.RegionalTerminalConfig.GetAllAreaTerminal())
        {

            var t = this.iJm(r);
            let e = this.GroupDataMap.get(r.GroupId);
            if (!e)
            {

                var i = ConfigManager_1.ConfigManager.RegionalTerminalConfig.GetAreaTerminalGroup(r.GroupId);
                if (!i) continue;
                (e = new RegionalTerminalDefine_1.RegionalTerminalGroupData).GroupId = r.GroupId;
                e.SortId = i.SortId;
                this.GroupDataMap.set(r.GroupId, e)
            }
            e.GameplayDataList.push(t)
        }
        return !0
    }
    OnClear()
    {

        return this.GroupDataMap.clear();
        this.GameplayDataMap.clear();
        this.N1g.clear(), !(this.V1g = !1)
    }
    iJm(e)
    {

        var t = new this.eJm[e.GamePlayType];
        t.Id = e.Id;
        t.GameplayId = e.GamePlayId;
        t.SortId = e.SortId;
        t.GroupId = e.GroupId;
        this.GameplayDataMap.set(e.Id, t);
        for (const r of e.AreaMapGroup)
        {

            var i = this.G1g.get(r) ?? [];
            i.push(e.Id);
            this.G1g.set(r, i)
        }
        return t
    }
    GetGameplayDataList(e = !0)
    {

        var t = new Set;
        i = new Set;
        if (e)
            for (const n of this.GetPinnedGameplayIds()) t.add(n);
        for (const a of this.G1g.get(this.CurrentUnlockAreaMapGroupId) ?? []) t.add(a);
        for (const o of t)
        {

            var r = this.GameplayDataMap.get(o);
            r && r.GetShowState() && i.add(r)
        }
        return Array.from(i).sort(this.SortGameplayData)
    }
    GetAreaMapGroupIdByInstanceId(e)
    {

        if (!this.V1g)
        {

            for (const t of ConfigManager_1.ConfigManager.RegionalTerminalConfig.GetAllAreaMapGroup())
                for (const e of t.InstanceDungeon) this.N1g.set(e, t.Id);
            this.V1g = !0
        }
        return this.N1g.get(e)
    }
    SetUnlockAreaMapGroupId(e)
    {

        this.Kvg.add(e)
    }
    InitGameplayPin(e)
    {

        this.tJm = e, Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 37, "[RegionalTerminal] 初始化终端信息", ["PinnedIdList", e])
    }
    UpdateGameplayPin(e, t)
    {

        var i = this.tJm.indexOf(e);
        t ? -1 === i && this.tJm.push(e) : -1 !== i && this.tJm.splice(i, 1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RegionalTerminalGameplayPinUpdate, e, t)
    }
    IsGameplayPin(e)
    {

        return this.tJm.includes(e)
    }
    GetPinnedGameplayIds()
    {

        return this.tJm
    }
    StartPinCdTimer()
    {

        this.ClearPinCdTimer();
        this.WNf = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {

            this.ClearPinCdTimer()
        }, RegionalTerminalDefine_1.PIN_CD_TIME)
    }
    ClearPinCdTimer()
    {

        this.WNf && TimerSystem_1.GameplayTimerSystem.Has(this.WNf) && TimerSystem_1.GameplayTimerSystem.Remove(this.WNf);
        this.WNf = void 0
    }
    get IsInPinCd()
    {

        return void 0 !== this.WNf
    }
    get BarFoldState()
    {

        return LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RegionalTerminalBarFoldState, !1) ?? !1
    }
    set BarFoldState(e)
    {

        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RegionalTerminalBarFoldState, e)
    }
    UpdateFuncIdConditionFinishedState(e, t)
    {

        this.VNf.set(e, t)
    }
    GetFuncIdConditionFinishedState(e, t)
    {

        return this.VNf.get(e)?.includes(t) ?? !1
    }
}
exports.RegionalTerminalModel = RegionalTerminalModel;
//# sourceMappingURL=RegionalTerminalModel.js.map
