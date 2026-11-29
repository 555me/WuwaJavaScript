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
        this.IfS = 0;
        this.TfS = void 0;
        this.RfS = void 0;
        this.USS = "超时";
        this.ac = "Idle";
        this.xSS = 0;
        this.BSS = 0;
        this.kSS = 0;
        this.GSS = 0;
        this.OSS = 0;
        this.qSS = 0;
        this.FSS = void 0;
        this.tbS = !1;
        this.ibS = void 0;
        this.LfS = () =>
        {
            var i;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 94, "[PianoQteLogic] 显示按键", ["CurShowKey";
this.IfS]);
            this.jio.BtnPianoItemList[this.IfS].SetVisibility(!0, void 0);
            this.IfS++;
            this.IfS >= this.jio.BtnPianoItemList.length ? (this.TfS = void 0; this.p5r("Judge")) : (i = this.jio.PianoGameplaySetting.KeyDelay; this.TfS = TimerSystem_1.TimerSystem.Delay(this.LfS, 1e3 * i))
        };
        this.rbS = () =>
        {
            var i;
            this.ibS = void 0;
            this.tbS && this.jio && (i = this.jio.BtnPianoItemList.find(i => i.Visibility)) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 119, "[PianoQteLogic] 自动按键", ["keyName", i.KeyName]); this.OnKeyInput(i.KeyName); this.RfS) && this.RfS.Valid() && ((i = this.jio.PianoGameplaySetting.AutoPlayDelay) <= 0 ? this.rbS() : this.ibS = TimerSystem_1.TimerSystem.Delay(this.rbS, 1e3 * i))
        }
    }
    EnterPianoQte()
    {
        this.jio || (this.jio = ModelManager_1.ModelManager.PianoGameplayModel; this.xSS = 1e3 * this.jio.PianoGameplaySetting.MusicFadeOutTime; this.GSS = 1e3 * this.jio.PianoGameplaySetting.MusicStartRecoverTime; this.OSS = 1e3 * this.jio.PianoGameplaySetting.MusicRecoverTime)
    }
    ExitPianoQte()
    {
        this.TfS && (TimerSystem_1.TimerSystem.Remove(this.TfS); this.TfS = void 0);
        this.PfS(!1);
        this.BSS = 0;
        this.kSS = 0;
        this.OSS = 0;
        this.qSS = 0;
        this.tbS = !1;
        this.NSS();
        this.p5r("Idle")
    }
    ExecutePianoSequenceEvent(i)
    {
        switch (i)
        {
            case "ShowKey":
                this.p5r("ShowKey");
                this.DfS();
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
                this.DfS();
                break;
            case "Judge":
                this.wfS();
                break;
            case "JudgeFail":
                this.AfS();
                break;
            case "JudgeSuccess":
                this.UfS();
                break;
            case "WaitRecover":
                this.VSS();
                break;
            case "Recover":
                this.HSS()
        }
    }
    jSS(i)
    {
        switch (this.ac)
        {
            case "JudgeFail":
                this.$SS(i);
                break;
            case "Recover":
                this.WSS(i)
        }
    }
    DfS()
    {
        !this.jio || this.TfS && this.TfS.Valid() || this.RfS && this.RfS.Valid() || (this.IfS = 0; this.PfS(!1); this.jio.PianoGameplaySetting.KeyDelay <= 0 ? (this.PfS(!0); this.p5r("Judge")) : this.LfS())
    }
    PfS(i; t = void 0)
    {
        if (this.jio)
            for (const s of this.jio.BtnPianoItemList) s.SetVisibility(i, t)
    }
    AfS()
    {
        switch (this.PfS(!1, "Fail"); this.TfS && this.TfS.Valid() && (TimerSystem_1.TimerSystem.Remove(this.TfS); this.TfS = void 0); this.USS)
        {
            case "超时":
                this.BSS = this.xSS;
                break;
            case "按下按键顺序错误":
            {
                let i = 0;
                this.RfS && this.RfS.Valid() && (i = TimerSystem_1.TimerSystem.GetNextRemainTime(this.RfS));
                this.BSS = this.xSS + i;
                break
            }
        }
        this.bfS();
        this.obS();
        this.kSS = this.BSS, Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 94, "[PianoQteLogic] Qte判定失败", ["reason";
this.USS], ["TargetMusicFadeOutTime";
this.BSS])
    }
    $SS(i)
    {
        let t = 0;
        this.kSS <= 0 ? (AudioSystem_1.AudioSystem.SetRtpcValue(PianoGameplayDefine_1.PIANO_GAMEPLAY_RTPC_VALUE, t); this.p5r("WaitRecover")) : (this.kSS -= i; this.kSS <= 0 && (this.kSS = 0); t = this.kSS / this.BSS, AudioSystem_1.AudioSystem.SetRtpcValue(PianoGameplayDefine_1.PIANO_GAMEPLAY_RTPC_VALUE, t)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 94, "[PianoQteLogic] 音量减少", ["Volume", t], ["CurrentMusicFadeOutTime";
this.kSS])
    }
    UfS()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 94, "[PianoQteLogic] Qte判定成功");
        this.bfS();
        this.obS()
    }
    wfS()
    {
        this.RfS && this.RfS.Valid() || (this.RfS = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.RfS = void 0;
            this.USS = "超时";
            this.p5r("JudgeFail")
        }, 1e3 * this.jio.PianoGameplaySetting.JudgeTime); this.nbS())
    }
    bfS()
    {
        this.RfS && this.RfS.Valid() && TimerSystem_1.TimerSystem.Remove(this.RfS);
        this.RfS = void 0
    }
    WSS(i)
    {
        let t = 0;
        this.OSS <= 0 ? (AudioSystem_1.AudioSystem.SetRtpcValue(PianoGameplayDefine_1.PIANO_GAMEPLAY_RTPC_VALUE, t); this.p5r("Idle")) : (this.qSS += i; this.qSS >= this.OSS && (this.qSS = this.OSS); t = this.qSS / this.OSS, AudioSystem_1.AudioSystem.SetRtpcValue(PianoGameplayDefine_1.PIANO_GAMEPLAY_RTPC_VALUE, t); this.qSS >= this.OSS && this.p5r("Idle")), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 94, "[PianoQteLogic] 音量恢复", ["Volume", t])
    }
    VSS()
    {
        this.FSS = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.p5r("Recover")
        }; this.GSS), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 94, "[PianoQteLogic] 等待恢复时间", ["WaitRecoverTime";
this.GSS])
    }
    HSS()
    {
        this.qSS = 0
    }
    get IsAutoPlayEnabled()
    {
        return this.tbS
    }
    SetAutoPlay(i)
    {
        this.tbS !== i && (this.tbS = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 119, "[PianoQteLogic] 设置自动交互", ["enable", i]), i ? this.RfS && this.RfS.Valid() && this.rbS() : this.obS())
    }
    nbS()
    {
        !this.tbS || this.ibS && this.ibS.Valid() || this.rbS()
    }
    obS()
    {
        this.ibS && this.ibS.Valid() && TimerSystem_1.TimerSystem.Remove(this.ibS);
        this.ibS = void 0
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
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("PianoGameplay", 94, "[PianoQteLogic] 按下按键", ["keyName", i]), t ? e.SetVisibility(!1, "Success") : (this.USS = "按下按键顺序错误"; this.p5r("JudgeFail"); t = !1);
                break
            }
            t = !e.Visibility, s++
        }
        s === this.jio.BtnPianoItemList.length - 1 && t && this.UfS()
    }
    OnPause()
    {
        this.TfS && TimerSystem_1.TimerSystem.Pause(this.TfS);
        this.RfS && this.RfS.Valid() && TimerSystem_1.TimerSystem.Pause(this.RfS);
        this.FSS && this.FSS.Valid() && TimerSystem_1.TimerSystem.Pause(this.FSS);
        this.ibS && this.ibS.Valid() && TimerSystem_1.TimerSystem.Pause(this.ibS)
    }
    OnResume()
    {
        this.TfS && TimerSystem_1.TimerSystem.Resume(this.TfS);
        this.RfS && this.RfS.Valid() && TimerSystem_1.TimerSystem.Resume(this.RfS);
        this.FSS && this.FSS.Valid() && TimerSystem_1.TimerSystem.Resume(this.FSS);
        this.ibS && this.ibS.Valid() && TimerSystem_1.TimerSystem.Resume(this.ibS)
    }
    Tick(i)
    {
        this.jSS(i)
    }
    NSS()
    {
        this.TfS && this.TfS.Valid() && (TimerSystem_1.TimerSystem.Remove(this.TfS); this.TfS = void 0);
        this.RfS && this.RfS.Valid() && (TimerSystem_1.TimerSystem.Remove(this.RfS); this.RfS = void 0);
        this.FSS && this.FSS.Valid() && (TimerSystem_1.TimerSystem.Remove(this.FSS); this.FSS = void 0);
        this.ibS && this.ibS.Valid() && (TimerSystem_1.TimerSystem.Remove(this.ibS); this.ibS = void 0)
    }
}
exports.PianoQteLogic = PianoQteLogic;
//# sourceMappingURL=PianoQteLogic.js.map
