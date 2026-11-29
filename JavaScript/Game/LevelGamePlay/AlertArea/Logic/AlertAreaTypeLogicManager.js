"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AlertAreaTypeLogicManager = void 0;
const Log_1 = require("../../../../Core/Common/Log");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
LawlessZoneAlertAreaLogic_1 = require("./LawlessZoneAlertAreaLogic");
class AlertAreaTypeLogicManager
{
    static Initialize()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateAreaAlertEnable; this.hbS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateAreaAlertUiEnable; this.lbS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateAreaAlertUiVisible; this._bS)
    }
    static Clear()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateAreaAlertEnable; this.hbS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateAreaAlertUiEnable; this.lbS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateAreaAlertUiVisible; this._bS);
        for (const e of this.lPi.values()) e.Clear();
        this.ubS.clear();
        this.lPi.clear()
    }
}
exports.AlertAreaTypeLogicManager = AlertAreaTypeLogicManager, (_a = AlertAreaTypeLogicManager).cbS = new Map([["LawlessZone", () => new LawlessZoneAlertAreaLogic_1.LawlessZoneAlertAreaLogic]]);
AlertAreaTypeLogicManager.lPi = new Map;
AlertAreaTypeLogicManager.ubS = new Map;
AlertAreaTypeLogicManager.hbS = (a, e) =>
{
    if (e)
    {
        if (_a.ubS.has(a)) return void(Log_1.Log.CheckError() && Log_1.Log.Error("AlertArea", 10, "[区域警戒] 区域重复触发开启事件", ["AreaId", a]));
        const r = ModelManager_1.ModelManager.AlertAreaModel.GetAreaAlertType(a);
        t = (_a.ubS.set(a, r), _a.cbS.get(r));
        if (!t) return void(Log_1.Log.CheckError() && Log_1.Log.Error("AlertArea", 10, "[区域警戒] 区域开启事件缺少Logic实例工厂", ["AreaId", a], ["AreaType", r]));
        let e = _a.lPi.get(r);
        e || (e = t(), _a.lPi.set(r, e), e.Initialize()), void e.OnAlertAreaEnableChanged(a, !0)
    }
    else
    {
        const r = _a.ubS.get(a);
        if (r)
        {
            const t = _a.cbS.get(r);
            t && ((e = _a.lPi.get(r)) ? (_a.ubS.delete(a), e.OnAlertAreaEnableChanged(a, !1), ModelManager_1.ModelManager.AlertAreaModel.HasEnabledAreaByType(r) || (_a.lPi.delete(r), e.Clear())) : (Log_1.Log.CheckError() && Log_1.Log.Error("AlertArea", 10, "[区域警戒] 区域关闭事件缺少Logic实例", ["AreaId", a], ["AreaType", r]), _a.ubS.delete(a)))
        }
    }
};
AlertAreaTypeLogicManager.lbS = (e, a) =>
{
    var r;
    t = _a.ubS.get(e);
    t && _a.cbS.has(t) && ((r = _a.lPi.get(t)) ? r.OnAlertAreaUiEnableChanged(e, a) : Log_1.Log.CheckError() && Log_1.Log.Error("AlertArea", 10, "[区域警戒] UI开启状态事件缺少Logic实例", ["AreaId", e], ["AreaType", t], ["Enabled", a]))
};
AlertAreaTypeLogicManager._bS = (e, a) =>
{
    var r;
    t = _a.ubS.get(e);
    t ? _a.cbS.has(t) && ((r = _a.lPi.get(t)) ? r.OnAlertAreaUiVisibleChanged(e, a) : Log_1.Log.CheckError() && Log_1.Log.Error("AlertArea", 10, "[区域警戒] UI显隐事件缺少Logic实例", ["AreaId", e], ["AreaType", t], ["Visible", a])) : Log_1.Log.CheckError() && Log_1.Log.Error("AlertArea", 10, "[区域警戒] UI显隐事件缺少类型映射", ["AreaId", e], ["Visible", a])
};
//# sourceMappingURL=AlertAreaTypeLogicManager.js.map
