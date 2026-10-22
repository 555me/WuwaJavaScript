"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PianoQteLogic = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
Log_1 = require("../../../Core/Common/Log");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
ModelManager_1 = require("../../Manager/ModelManager");
PianoGameplayDefine_1 = require("./PianoGameplayDefine");
class PianoQteLogic
{
    constructor()
    {
        this.jio = void 0;
        this.LcS = 0;
        this.wcS = void 0;
        this.bcS = void 0;
        this.GCS = "超时";
        this.ac = "Idle";
        this.OCS = 0;
        this.qCS = 0;
        this.FCS = 0;
        this.NCS = 0;
        this.VCS = 0;
        this.HCS = 0;
        this.jCS = void 0;
        this.qMS = !1;
        this.FMS = void 0;
        this.PcS = () =>
        {
            var i;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 94, "[PianoQteLogic] 显示按键", ["CurShowKey";
this.LcS]);
            this.jio.BtnPianoItemList[this.LcS].SetVisibility(!0, void 0);
            this.LcS++;
            this.LcS >= this.jio.BtnPianoItemList.length ? (this.wcS = void 0; this.p5r("Judge")) : (i = this.jio.PianoGameplaySetting.KeyDelay; this.wcS = TimerSystem_1.TimerSystem.Delay(this.PcS, 1e3 * i))
        };
        this.NMS = () =>
        {
            var i;
            this.FMS = void 0;
            this.qMS && this.jio && (i = this.jio.BtnPianoItemList.find(i => i.Visibility)) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 119, "[PianoQteLogic] 自动按键", ["keyName", i.KeyName]); this.OnKeyInput(i.KeyName); this.bcS) && this.bcS.Valid() && ((i = this.jio.PianoGameplaySetting.AutoPlayDelay) <= 0 ? this.NMS() : this.FMS = TimerSystem_1.TimerSystem.Delay(this.NMS, 1e3 * i))
        }
    }
    EnterPianoQte()
    {
        this.jio || (this.jio = ModelManager_1.ModelManager.PianoGameplayModel; this.OCS = 1e3 * this.jio.PianoGameplaySetting.MusicFadeOutTime; this.NCS = 1e3 * this.jio.PianoGameplaySetting.MusicStartRecoverTime; this.VCS = 1e3 * this.jio.PianoGameplaySetting.MusicRecoverTime)
    }
    ExitPianoQte()
    {
        this.wcS && (TimerSystem_1.TimerSystem.Remove(this.wcS); this.wcS = void 0);
        this.UcS(!1);
        this.qCS = 0;
        this.FCS = 0;
        this.VCS = 0;
        this.HCS = 0;
        this.qMS = !1;
        this.$CS();
        this.p5r("Idle")
    }
    ExecutePianoSequenceEvent(i)
    {
        switch (i)
        {
            case "ShowKey":
                this.p5r("ShowKey");
                this.xcS();
                break;
            case "SeqEnd":
                0 === ModelManager_1.ModelManager.PianoGameplayModel.GameplayStage && (ModelManager_1.ModelManager.PianoGameplayModel.GameplayStage = 1)
        }
    }
    p5r(i)
    {
        if (this.ac !== i) switch (Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 94, "[PianoQteLogic] 切换Qte状态", ["state", i.toString()]); this.ac = i; this.ac)
        {
            case "ShowKey":
                this.xcS();
                break;
            case "Judge":
                this.AcS();
                break;
            case "JudgeFail":
                this.BcS();
                break;
            case "JudgeSuccess":
                this.kcS();
                break;
            case "WaitRecover":
                this.WCS();
                break;
            case "Recover":
                this.KCS()
        }
    }
    QCS(i)
    {
        switch (this.ac)
        {
            case "JudgeFail":
                this.XCS(i);
                break;
            case "Recover":
                this.YCS(i)
        }
    }
    xcS()
    {
        !this.jio || this.wcS && this.wcS.Valid() || this.bcS && this.bcS.Valid() || (this.LcS = 0; this.UcS(!1); this.jio.PianoGameplaySetting.KeyDelay <= 0 ? (this.UcS(!0); this.p5r("Judge")) : this.PcS())
    }
    UcS(i; t = void 0)
    {
        if (this.jio)
            for (const s of this.jio.BtnPianoItemList) s.SetVisibility(i, t)
    }
    BcS()
    {
        switch (this.UcS(!1, "Fail"); this.wcS && this.wcS.Valid() && (TimerSystem_1.TimerSystem.Remove(this.wcS); this.wcS = void 0); this.GCS)
        {
            case "超时":
                this.qCS = this.OCS;
                break;
            case "按下按键顺序错误":
            {
                let i = 0;
                this.bcS && this.bcS.Valid() && (i = TimerSystem_1.TimerSystem.GetNextRemainTime(this.bcS));
                this.qCS = this.OCS + i;
                break
            }
        }
        this.DcS();
        this.VMS();
        this.FCS = this.qCS, Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 94, "[PianoQteLogic] Qte判定失败", ["reason";
this.GCS], ["TargetMusicFadeOutTime";
this.qCS])
    }
    XCS(i)
    {
        let t = 0;
        this.qCS <= 0 ? (AudioSystem_1.AudioSystem.SetRtpcValue(PianoGameplayDefine_1.PIANO_GAMEPLAY_RTPC_VALUE, t); this.p5r("WaitRecover")) : (this.FCS -= i; this.FCS <= 0 && (this.FCS = 0); t = this.FCS / this.qCS, AudioSystem_1.AudioSystem.SetRtpcValue(PianoGameplayDefine_1.PIANO_GAMEPLAY_RTPC_VALUE, t)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 94, "[PianoQteLogic] 音量减少", ["Volume", t])
    }
    kcS()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 94, "[PianoQteLogic] Qte判定成功");
        this.UcS(!1, "Success");
        this.DcS();
        this.VMS()
    }
    AcS()
    {
        this.bcS && this.bcS.Valid() || (this.bcS = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.bcS = void 0;
            this.GCS = "超时";
            this.p5r("JudgeFail")
        }, 1e3 * this.jio.PianoGameplaySetting.JudgeTime); this.HMS())
    }
    DcS()
    {
        this.bcS && this.bcS.Valid() && TimerSystem_1.TimerSystem.Remove(this.bcS);
        this.bcS = void 0
    }
    YCS(i)
    {
        let t = 0;
        this.VCS <= 0 ? (AudioSystem_1.AudioSystem.SetRtpcValue(PianoGameplayDefine_1.PIANO_GAMEPLAY_RTPC_VALUE, t); this.p5r("Idle")) : (this.HCS += i; this.HCS >= this.VCS && (this.HCS = this.VCS); t = this.HCS / this.VCS, AudioSystem_1.AudioSystem.SetRtpcValue(PianoGameplayDefine_1.PIANO_GAMEPLAY_RTPC_VALUE, t); this.HCS >= this.VCS && this.p5r("Idle")), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 94, "[PianoQteLogic] 音量恢复", ["Volume", t])
    }
    WCS()
    {
        this.p5r("WaitRecover");
        this.jCS = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.p5r("Recover")
        }; this.NCS), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 94, "[PianoQteLogic] 等待恢复时间", ["WaitRecoverTime";
this.NCS])
    }
    KCS()
    {
        this.HCS = 0
    }
    get IsAutoPlayEnabled()
    {
        return this.qMS
    }
    SetAutoPlay(i)
    {
        this.qMS !== i && (this.qMS = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 119, "[PianoQteLogic] 设置自动交互", ["enable", i]), i ? this.bcS && this.bcS.Valid() && this.NMS() : this.VMS())
    }
    HMS()
    {
        !this.qMS || this.FMS && this.FMS.Valid() || this.NMS()
    }
    VMS()
    {
        this.FMS && this.FMS.Valid() && TimerSystem_1.TimerSystem.Remove(this.FMS);
        this.FMS = void 0
    }
    OnKeyInput(i)
    {
        let t = !0;
        s = 0;
        for (const e of this.jio.BtnPianoItemList)
        {
            if (i === e.KeyName)
            {
                if (!e.Visibility) return;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 94, "[PianoQteLogic] 按下按键", ["keyName", i]), t ? e.SetVisibility(!1, "Success") : (this.GCS = "按下按键顺序错误"; this.p5r("JudgeFail"); t = !1);
                break
            }
            t = !e.Visibility, s++
        }
        s === this.jio.BtnPianoItemList.length - 1 && t && this.kcS()
    }
    OnPause()
    {
        this.wcS && TimerSystem_1.TimerSystem.Pause(this.wcS);
        this.bcS && this.bcS.Valid() && TimerSystem_1.TimerSystem.Pause(this.bcS);
        this.jCS && this.jCS.Valid() && TimerSystem_1.TimerSystem.Pause(this.jCS);
        this.FMS && this.FMS.Valid() && TimerSystem_1.TimerSystem.Pause(this.FMS)
    }
    OnResume()
    {
        this.wcS && TimerSystem_1.TimerSystem.Resume(this.wcS);
        this.bcS && this.bcS.Valid() && TimerSystem_1.TimerSystem.Resume(this.bcS);
        this.jCS && this.jCS.Valid() && TimerSystem_1.TimerSystem.Resume(this.jCS);
        this.FMS && this.FMS.Valid() && TimerSystem_1.TimerSystem.Resume(this.FMS)
    }
    Tick(i)
    {
        this.QCS(i)
    }
    $CS()
    {
        this.wcS && this.wcS.Valid() && (TimerSystem_1.TimerSystem.Remove(this.wcS); this.wcS = void 0);
        this.bcS && this.bcS.Valid() && (TimerSystem_1.TimerSystem.Remove(this.bcS); this.bcS = void 0);
        this.jCS && this.jCS.Valid() && (TimerSystem_1.TimerSystem.Remove(this.jCS); this.jCS = void 0);
        this.FMS && this.FMS.Valid() && (TimerSystem_1.TimerSystem.Remove(this.FMS); this.FMS = void 0)
    }
}
exports.PianoQteLogic = PianoQteLogic;
//# sourceMappingURL=PianoQteLogic.js.map
