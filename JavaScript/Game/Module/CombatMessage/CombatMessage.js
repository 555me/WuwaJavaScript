"use strict";
var __decorate = this && this.__decorate || function (e, t, o, a)
{
    var r;
    i = arguments.length;
    s = i < 3 ? t : null === a ? a = Object.getOwnPropertyDescriptor(t, o) : a;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, o, a);
    else
        for (var n = e.length - 1; 0 <= n; n--)(r = e[n]) && (s = (i < 3 ? r(s) : 3 < i ? r(t, o, s) : r(t, o)) || s);
    return 3 < i && s && Object.defineProperty(t, o, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CombatNet = void 0;
const cpp_1 = require("cpp");
Log_1 = require("../../../Core/Common/Log");
LogAnalyzer_1 = require("../../../Core/Common/LogAnalyzer");
Time_1 = require("../../../Core/Common/Time");
NetDefine_1 = require("../../../Core/Define/Net/NetDefine");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Entity_1 = require("../../../Core/Entity/Entity");
Macro_1 = require("../../../Core/Preprocessor/Macro");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../Manager/ModelManager");
CombatDebugController_1 = require("../../Utils/CombatDebugController");
var CombatCommon = Protocol_1.Aki.Protocol.K8n;
PushData = Protocol_1.Aki.Protocol.CombatMessage.OFs;
RequestData = Protocol_1.Aki.Protocol.CombatMessage.FFs;
SendData = Protocol_1.Aki.Protocol.CombatMessage.VFs;
const Stats_1 = require("../../../Core/Common/Stats");
IS_WITH_EDITOR = cpp_1.KuroApplication.IsWithEditor() ? 1 : void 0;
class CombatNet
{
    static CheckHandle(e, t, o, a)
    {
        return "function" == typeof e || (Log_1.Log.CheckError() && Log_1.Log.Error("MultiplayerCombat", 20, "CombatMessage notify callback should be static function", ["MessageKey", t], ["MessageId", o], ["FunctionName", a]), !1)
    }
    static Listen(o, i; s = !1)
    {
        const n = NetDefine_1.ECombatNotifyDataMessage[o];
        return (a, t, r) =>
        {
            if (this.CheckHandle(a, o, n, t))
            {
                let e = this.NotifyMap.get(n);
                e || (e = {
                    Type: 0,
                    IsSync: i,
                    IsCache: s,
                    Listener: void 0,
                    Preprocessor: void 0
                }; this.NotifyMap.set(n, e));
                1 === e.Type || e.Listener ? Log_1.Log.CheckError() && Log_1.Log.Error("MultiplayerCombat", 20, "重复注册函数监听", ["MessageKey", o], ["MessageId", n], ["FunctionName", t]) : (e.IsSync = e.IsSync ?? i; this.CheckHandle(a, o, n, t) && (e.Listener = (e, t, o) =>
                {
                    r.value?.call(a, e, t, o)
                }))
            }
        }
    }
    static Preprocess(o)
    {
        const i = NetDefine_1.ECombatNotifyDataMessage[o];
        return (a, t, r) =>
        {
            if (this.CheckHandle(a, o, i, t))
            {
                let e = this.NotifyMap.get(i);
                e || (e = {
                    Type: 0,
                    IsSync: void 0,
                    IsCache: void 0,
                    Listener: void 0,
                    Preprocessor: void 0
                }; this.NotifyMap.set(i, e));
                1 === e.Type || e.Preprocessor ? Log_1.Log.CheckError() && Log_1.Log.Error("MultiplayerCombat", 20, "不能为组件listener注册预处理函数或重复注册预处理函数", ["MessageKey", o], ["MessageId", i], ["FunctionName", t]) : e.Preprocessor = (e, t, o) => r.value?.call(a, e, t, o)
            }
        }
    }
    static GenerateRpcId()
    {
        return CombatNet.zyt < 32767 ? ++CombatNet.zyt : CombatNet.zyt = 0
    }
    static RemovePendingCall(e)
    {
        this.R5l.delete(e)
    }
    static Call(e, t, o, a, r, i, s, n)
    {
        if (CombatNet.Tc_.Start(), r && this.R5l.has(r))
        {
            const [c, M, m] = this.R5l.get(r);
            CombatNet.RequestMap.set(c, M), ModelManager_1.ModelManager.CombatMessageModel.MessagePack.R5n.push(m);
            this.R5l.delete(r)
        }
        var t = t instanceof Entity_1.Entity ? t : ModelManager_1.ModelManager.CreatureModel.GetEntity(t)?.Entity;
        _ = t?.GetComponent(0)?.GetCreatureDataId() ?? 0;
        l = NetDefine_1.ECombatRequestDataMessage[e];
        const c = CombatNet.GenerateRpcId();
        var i = i ?? ModelManager_1.ModelManager.CombatMessageModel.GenMessageId();
        C = RequestData.create();
        C.W8n = c;
        C.K8n = CombatNet.CreateCombatCommon(_, s, r, i), C[l] = o;
        const m = SendData.create();
        return m.x5n = C, n ? this.R5l.set(i, [c, a, m]) : (CombatNet.RequestMap.set(c, a), ModelManager_1.ModelManager.CombatMessageModel.MessagePack.R5n.push(m)), CombatNet.DataReport(e, t, o), CombatNet.Tc_.Stop(), i
    }
    static DataReport(e, t, o)
    {
        var o = NetDefine_1.messageDefine[e].encode(o).finish();
        t = t?.GetComponent(0);
        a = t?.GetPbDataId();
        r = t?.GetEntityType();
        t = t?.GetCreatureDataId();
        0 < o.length && (t = {
            scene_id: ModelManager_1.ModelManager.CreatureModel.GetSceneId(),
            instance_id: ModelManager_1.ModelManager.CreatureModel.GetInstanceId(),
            creature_id: t,
            pb_data_id: a,
            entity_type: r,
            msg_id: e,
            length: o.length,
            is_multi: ModelManager_1.ModelManager.GameModeModel.IsMulti,
            is_request: !0,
            ed: IS_WITH_EDITOR,
            br: LogAnalyzer_1.LogAnalyzer.GetBranch()
        }; a = JSON.stringify(t), CombatDebugController_1.CombatDebugController.DataReport("COMBAT_MESSAGE_INFO", a))
    }
    static Send(e, t, o, a, r, i)
    {
        if (CombatNet.bc_.Start(), a && this.R5l.has(a))
        {
            const [_, l, n] = this.R5l.get(a);
            CombatNet.RequestMap.set(_, l), ModelManager_1.ModelManager.CombatMessageModel.MessagePack.R5n.push(n);
            this.R5l.delete(a)
        }
        var e = NetDefine_1.ECombatPushDataMessage[e];
        s = PushData.create();
        t = t?.GetComponent(0)?.GetCreatureDataId() ?? 0;
        r = r ?? ModelManager_1.ModelManager.CombatMessageModel.GenMessageId();
        s.K8n = CombatNet.CreateCombatCommon(t, i, a, r), s[e] = o;
        const n = SendData.create();
        return n.Q8n = s, ModelManager_1.ModelManager.CombatMessageModel.MessagePack.R5n.push(n), CombatNet.bc_.Stop(), r
    }
    static CreateCombatCommon(e, t, o, a)
    {
        return CombatCommon.create(
        {
            F4n: e,
            X8n: o ? MathUtils_1.MathUtils.BigIntToLong(o) : 0,
            $8n: MathUtils_1.MathUtils.BigIntToLong(a ?? ModelManager_1.ModelManager.CombatMessageModel.GenMessageId()),
            Y8n: ModelManager_1.ModelManager.CreatureModel.GetPlayerId(),
            J8n: Time_1.Time.NowSeconds,
            z8n: t ?? !1
        })
    }
}
CombatNet.NotifyMap = new Map;
CombatNet.zyt = 0;
CombatNet.RequestMap = new Map;
CombatNet.R5l = new Map;
CombatNet.Tc_ = Stats_1.Stat.Create("CombatNet.Call");
CombatNet.bc_ = Stats_1.Stat.Create("CombatNet.Send"), __decorate([Macro_1.MethodPruner], CombatNet, "DataReport", null);
exports.CombatNet = CombatNet;
//# sourceMappingURL=CombatMessage.js.map
