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
        this.DSd.clear(), !0
    }
    static async Enter(e)
    {
        if (this.DSd.get(e.Type)) Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "乐器玩法已存在", ["Type", e.Type]);
        else
        {
            var t = MusicalInstrumentDefine_1.musicalInstrumentSubControllerCreators[e.Type];
            if (t)
            {
                var r = ModelManager_1.ModelManager.MusicalInstrumentModel.GetSubModel(e.Type);
                if (void 0 !== e.QteId)
                {
                    var n = MusicalInstrumentQteConfigById_1.configMusicalInstrumentQteConfigById.GetConfig(e.QteId);
                    if (!n) return;
                    n = ModelManager_1.ModelManager.MusicalInstrumentModel.ParseQteData(n);
                    r?.SetQteData(n)
                }
                n = t();
                t = (this.DSd.set(e.Type, n), await n.OnEnter(e));
                t ? Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "乐器玩法进入完成", ["Type", e.Type]) : (Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "乐器玩法进入失败", ["Type", e.Type]); this.DSd.delete(e.Type), r?.ClearQteData())
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, `未找到类型${e.Type}对应的SubController`)
        }
    }
    static async Exit(e)
    {
        var t = this.DSd.get(e.Type);
        return t ? (await t.OnExit(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("MusicalInstrument", 88, "乐器玩法退出完成", ["Type", e.Type]); this.DSd.delete(e.Type), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "乐器玩法不存在", ["Type", e.Type]), !1)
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
}(exports.MusicalInstrumentController = MusicalInstrumentController)._Kv = e =>
{
    var t, r;
    e.fWv && (t = MathUtils_1.MathUtils.LongToNumber(e.F4n), (r = ModelManager_1.ModelManager.CreatureModel.GetEntityById(t)?.Entity?.GetComponent(1)?.Owner) ? AudioSystem_1.AudioSystem.PostEvent(e.fWv, r,
    {
        StopWhenOwnerDestroyed: !0
    }) : Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "古琴玩法:获取不到弹奏实体Actor", ["EntityId", t]))
};
MusicalInstrumentController.DSd = new Map;
//# sourceMappingURL=MusicalInstrumentController.js.map
