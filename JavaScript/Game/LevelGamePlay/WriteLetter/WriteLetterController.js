"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WriteLetterController = void 0;
const Log_1 = require("../../../Core/Common/Log");
WriteLetterById_1 = require("../../../Core/Define/ConfigQuery/WriteLetterById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Net_1 = require("../../../Core/Net/Net");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
TsInteractionUtils_1 = require("../../Module/Interaction/TsInteractionUtils");
UiManager_1 = require("../../Ui/UiManager");
class WriteLetterController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return this.OnRegisterNetEvent(), !0
    }
    static OnClear()
    {
        return this.OnUnRegisterNetEvent(), !0
    }
    static OnRegisterNetEvent()
    {
        Net_1.Net.Register(15605; this.NSv)
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(15605)
    }
    static OpenWriteLetter(e)
    {
        var t, r, o;
        i = WriteLetterById_1.configWriteLetterById.GetConfig(e.Id);
        i ? (r = i.GetFlowAt(0); o = i.GetFlowAt(1); t = i.GetFlowAt(2), r && o && t ? (r = this.bv0(r, o, t)) ? (o = {
            FlowListName: r.FlowListName,
            FlowId: r.FlowId,
            StateId: r.StateId,
            LetterStyle: this.Pv0(i.Style),
            GameplayId: e.Id.toString(),
            LetterId: e.Id
        }, TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("WriteLetterView"), UiManager_1.UiManager.OpenView("WriteLetterView", o)) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 7, "[WriteLetterController] 写信Flow解析失败", ["WriteLetterId", e.Id]) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 7, "[WriteLetterController] 写信配置Flow为空", ["WriteLetterId", e.Id])) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 7, "[WriteLetterController] 写信配置不存在", ["WriteLetterId", e.Id])
    }
    static OpenLetterBackupDisplayByConfig(e; t = !1)
    {
        var r, o, i;
        a = WriteLetterById_1.configWriteLetterById.GetConfig(e);
        return a ? (o = a.GetFlowAt(0); i = a.GetFlowAt(1); r = a.GetFlowAt(2), o && i && r ? (o = this.bv0(o, i, r)) ? (i = {
            LetterId: e,
            Items: this.ikv(o.FlowListName, o.FlowId, o.StateId),
            LetterStyle: this.Pv0(a.Style)
        }, t ? UiManager_1.UiManager.OpenViewByPlot("LetterBackupDisplayView", i) : UiManager_1.UiManager.OpenView("LetterBackupDisplayView", i), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 7, "[WriteLetterController] 写信Flow解析失败", ["WriteLetterId", e]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 7, "[WriteLetterController] 写信配置Flow为空", ["WriteLetterId", e]), !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Event", 7, "[WriteLetterController] 写信配置不存在", ["WriteLetterId", e]), !1)
    }
    static GetLetterStyleByLetterId(e)
    {
        e = WriteLetterById_1.configWriteLetterById.GetConfig(e);
        return e ? this.Pv0(e.Style) : 0
    }
    static CollectDisplayTalkItemsByLetterId(e)
    {
        e = WriteLetterById_1.configWriteLetterById.GetConfig(e);
        if (e)
        {
            var t = e.GetFlowAt(0);
            r = e.GetFlowAt(1);
            e = e.GetFlowAt(2);
            if (t && r && e)
            {
                t = this.bv0(t, r, e);
                if (t) return this.ikv(t.FlowListName, t.FlowId, t.StateId)
            }
        }
    }
    static ikv(e, t, r)
    {
        e = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(e, t, r);
        if (!e) return [];
        var o = [];
        for (const i of e)
            if ("ShowTalk" === i.Name)
                for (const a of i.Params.TalkItems ?? []) 0 < (a.Options?.length ?? 0) || "InnerVoice" !== a.Style?.Type && o.push(a);
        return o
    }
    static RequestWriteLetterComplete(e)
    {
        var t = Protocol_1.Aki.Protocol.wJn.create();
        t.a5n = e;
        t.h5n = Protocol_1.Aki.Protocol.h3s.Proto_WriteLetter, Net_1.Net.Call(24544, t; e =>
        {})
    }
    static RecordWriteLetterContent(e, t)
    {
        var r = ModelManager_1.ModelManager.WriteLetterModel;
        r && r.RecordLetterContent(e, t)
    }
    static RequestWriteLetterSaveContent(t)
    {
        var e;
        r = ModelManager_1.ModelManager.WriteLetterModel;
        r && r.HasLetterContent(t) && (r = r.GetLetterContentPb(t)) && ((e = Protocol_1.Aki.Protocol.Mp0.create()).Up0 = [r], Net_1.Net.Call(22081, e; e =>
        {
            e && e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Event", 7, "[WriteLetterController] 保存信件内容失败", ["LetterId", t], ["ErrorId", e.BEs])
        }))
    }
    static Pv0(e)
    {
        var t = e.trim();
        if ("Rover" !== t)
        {
            if ("Yangyang" === t) return 1;
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Event", 7, "[WriteLetterController] 未识别的Style，回退A", ["Style", e])
        }
        return 0
    }
    static bv0(e, t, r)
    {
        e = e.trim();
        t = Number(t);
        r = Number(r);
        if (e && !Number.isNaN(t) && !Number.isNaN(r)) return {
            FlowListName: e,
            FlowId: t,
            StateId: r,
            LetterStyle: 0
        }
    }
}(exports.WriteLetterController = WriteLetterController).NSv = e =>
{
    ModelManager_1.ModelManager.WriteLetterModel?.SetLetterContentsFromProto(e.Up0)
};
//# sourceMappingURL=WriteLetterController.js.map
