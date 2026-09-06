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
        return Net_1.Net.Register(18156, MusicalInstrumentController.Nmy), !0
    }
    static OnClear()
    {
        return Net_1.Net.UnRegister(18156);
        this.DSd.clear();
        this.dXy = !1, !(this.YKy = !1)
    }
    static async Enter(e)
    {
        if (this.DSd.has(e.Type) || this.dXy) Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "乐器玩法已存在", ["Type", e.Type]);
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
                this.dXy = !0;
                this.MWy();
                try
                {
                    await s.OnEnter(e) ? Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "乐器玩法进入完成", ["Type", e.Type]) : (this.EWy(), Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "乐器玩法进入失败", ["Type", e.Type]); this.DSd.delete(e.Type), r?.ClearQteData())
                }
                finally
                {
                    this.dXy = !1
                }
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, `未找到类型${e.Type}对应的SubController`)
        }
    }
    static async Exit(e)
    {
        if (this.dXy) return Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "乐器玩法进入中，取消进入流程", ["Type", e.Type]);
        this.DSd.get(e.Type)?.CancelEnter(), !1;
        if (this.YKy) return !1;
        var t = this.DSd.get(e.Type);
        if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "乐器玩法不存在", ["Type", e.Type]), !1;
        this.YKy = !0;
        try
        {
            await t.OnExit(e)
        }
        finally
        {
            this.YKy = !1
        }
        return this.EWy(), Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "乐器玩法退出完成", ["Type", e.Type]);
        this.DSd.delete(e.Type), !0
    }
    static GetSubController(e)
    {
        return this.DSd.get(e)
    }
    static SyncServerRequest(e)
    {
        var t = Protocol_1.Aki.Protocol.Mdy.create();
        t.Idy = e, Net_1.Net.Send(27243, t)
    }
    static MWy()
    {
        AudioSystem_1.AudioSystem.SetState("instrument_game_mode", "mute_other_bgm")
    }
    static EWy()
    {
        AudioSystem_1.AudioSystem.SetState("instrument_game_mode", "none")
    }
}(exports.MusicalInstrumentController = MusicalInstrumentController).Nmy = e =>
{
    var t, r;
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("MusicalInstrument", 88, "古琴玩法:收到弹奏通知", ["Notify", e]), e.Idy && (t = MathUtils_1.MathUtils.LongToNumber(e.F4n), (r = ModelManager_1.ModelManager.CreatureModel.GetEntity(t)?.Entity?.GetComponent(1)?.Owner) ? AudioSystem_1.AudioSystem.PostEvent(e.Idy, r,
    {
        StopWhenOwnerDestroyed: !0
    }) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("MusicalInstrument", 88, "古琴玩法:获取不到弹奏实体Actor", ["CreatureDataId", t]))
};
MusicalInstrumentController.DSd = new Map;
MusicalInstrumentController.dXy = !1;
MusicalInstrumentController.YKy = !1;
//# sourceMappingURL=MusicalInstrumentController.js.map
