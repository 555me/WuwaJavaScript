"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MusicalInstrumentController = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
Log_1 = require("../../../Core/Common/Log");
MusicalInstrumentQteConfigById_1 = require("../../../Core/Define/ConfigQuery/MusicalInstrumentQteConfigById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Net_1 = require("../../../Core/Net/Net");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../Manager/ModelManager");
MusicalInstrumentDefine_1 = require("./MusicalInstrumentDefine");
class MusicalInstrumentController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return Net_1.Net.Register(23193, MusicalInstrumentController._Kv), !0
    }
    static OnClear()
    {
        return Net_1.Net.UnRegister(23193);
        this.DSd.clear();
        this.QCy = !1, !(this.qCy = !1)
    }
    static async Enter(e)
    {
        if (this.DSd.has(e.Type) || this.QCy) Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "乐器玩法已存在", ["Type", e.Type]);
        else
        {
            var t = MusicalInstrumentDefine_1.musicalInstrumentSubControllerCreators[e.Type];
            if (t)
            {
                var r = ModelManager_1.ModelManager.MusicalInstrumentModel.GetSubModel(e.Type);
                if (void 0 !== e.QteId)
                {
                    var s = MusicalInstrumentQteConfigById_1.configMusicalInstrumentQteConfigById.GetConfig(e.QteId);
                    if (!s) return;
                    s = ModelManager_1.ModelManager.MusicalInstrumentModel.ParseQteData(s);
                    r?.SetQteData(s)
                }
                s = t();
                this.DSd.set(e.Type, s);
                this.QCy = !0;
                this.bCy();
                try
                {
                    await s.OnEnter(e) ? Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "乐器玩法进入完成", ["Type", e.Type]) : (this.PCy(), Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "乐器玩法进入失败", ["Type", e.Type]); this.DSd.delete(e.Type), r?.ClearQteData())
                }
                finally
                {
                    this.QCy = !1
                }
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, `未找到类型${e.Type}对应的SubController`)
        }
    }
    static async Exit(e)
    {
        if (this.QCy) return Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "乐器玩法进入中，取消进入流程", ["Type", e.Type]);
        this.DSd.get(e.Type)?.CancelEnter(), !1;
        if (this.qCy) return !1;
        var t = this.DSd.get(e.Type);
        if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "乐器玩法不存在", ["Type", e.Type]), !1;
        this.qCy = !0;
        try
        {
            await t.OnExit(e)
        }
        finally
        {
            this.qCy = !1
        }
        return this.PCy(), Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "乐器玩法退出完成", ["Type", e.Type]);
        this.DSd.delete(e.Type), !0
    }
    static GetSubController(e)
    {
        return this.DSd.get(e)
    }
    static SyncServerRequest(e)
    {
        var t = Protocol_1.Aki.Protocol.mWv.create();
        t.fWv = e, Net_1.Net.Send(19034, t)
    }
    static bCy()
    {
        AudioSystem_1.AudioSystem.SetState("instrument_game_mode", "mute_other_bgm")
    }
    static PCy()
    {
        AudioSystem_1.AudioSystem.SetState("instrument_game_mode", "none")
    }
}(exports.MusicalInstrumentController = MusicalInstrumentController)._Kv = e =>
{
    var t, r;
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("MusicalInstrument", 88, "古琴玩法:收到弹奏通知", ["Notify", e]), e.fWv && (t = MathUtils_1.MathUtils.LongToNumber(e.F4n), (r = ModelManager_1.ModelManager.CreatureModel.GetEntity(t)?.Entity?.GetComponent(1)?.Owner) ? AudioSystem_1.AudioSystem.PostEvent(e.fWv, r,
    {
        StopWhenOwnerDestroyed: !0
    }) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("MusicalInstrument", 88, "古琴玩法:获取不到弹奏实体Actor", ["CreatureDataId", t]))
};
MusicalInstrumentController.DSd = new Map;
MusicalInstrumentController.QCy = !1;
MusicalInstrumentController.qCy = !1;
//# sourceMappingURL=MusicalInstrumentController.js.map
