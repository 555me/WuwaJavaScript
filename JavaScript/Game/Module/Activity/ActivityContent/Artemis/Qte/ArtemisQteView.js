"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ArtemisQteView = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise");
CommonDefine_1 = require("../../../../../../Core/Define/CommonDefine");
TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
UiTickViewBase_1 = require("../../../../../Ui/Base/UiTickViewBase");
LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer");
ArtemisQteClickTipsItem_1 = require("./ArtemisQteClickTipsItem");
ArtemisQteDefine_1 = require("./ArtemisQteDefine");
ArtemisQteProgressItem_1 = require("./ArtemisQteProgressItem");
MAX_QTE_ROUNG = 1;
GAME_END_TIME = 800;
class ArtemisQteView extends UiTickViewBase_1.UiTickViewBase
{

    constructor()
    {

        super(...arguments);
        this.GameInfo = void 0;
        this.hfl = void 0;
        this.HDe = void 0;
        this._U1 = void 0;
        this._Vf = void 0;
        this.CurrentGameplayId = 0;
        this.f7_ = 0;
        this.At_ = t =>
        {

            this.hfl.OnArrowStayAreaUpdate(t)
        };
        this.xt_ = () =>
        {

            var t, e, i;
            this.GameInfo.IsGamePause() || (e = (t = this.GameInfo.GetRingInfo()).CurrentArrowStayCellIndex, (i = t.CheckInArea(t.GetPerfectAreas(), e)) ? this.Ufl(2, i) : (i = t.CheckInArea(t.GetQteAreas(), e)) ? this.Ufl(1, i) : this.Ufl(0, void 0))
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.xt_]]
    }
    async OnBeforeStartAsync()
    {

        var t = this.OpenParam;
        t = (this.GameplayStart(t?.GamePlayId, MAX_QTE_ROUNG); this._Vf = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), []);
        e = (this.hfl = new ArtemisQteProgressItem_1.ArtemisQteProgressItem; this.GetCurrentGameplayId);
        e = (this.hfl?.Init(e; this.GameInfo); this.GetItem(0).GetOwner());
        e = (t.push(this.hfl.CreateThenShowByActorAsync(e)); this._U1 = new ArtemisQteClickTipsItem_1.ArtemisQteClickTipsItem; this.GetItem(2).GetOwner());
        t.push(this._U1.CreateThenShowByActorAsync(e)), await Promise.all(t)
    }
    OnBeforeShow()
    {

        this.Gti(this._Vf, "Start");
        this.hfl?.PlayAnim("Start")
    }
    async OnBeforeHideAsync()
    {

        this.hfl?.PlayAnim("Close"), await this._Vf?.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise)
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnArtemisQteAreaChange; this.At_)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnArtemisQteAreaChange; this.At_)
    }
    OnStart()
    {

        this.AU();
        this.hfl?.InitRing();
        this._U1?.SetActive(!1)
    }
    AU()
    {

        this.GameInfo.SetGameStage(1);
        this.GameInfo.GetRingInfo().EnterNextValidArea();
        this.mO_()
    }
    OnBeforeDestroy()
    {

        this.HDe && this.HDe();
        this._Vf?.Clear();
        this._Vf = void 0
    }
    OnTick(t)
    {

        this.hfl?.OnTick(t);
        this.GameInfo.IsGamePause() || (t = t / CommonDefine_1.MILLIONSECOND_PER_SECOND; this.GameInfo.CurrentScore += this.ScoreUp * t; t = (this?.GetCurrentPlayConfig())?.MaxScore ?? 0; this.GameInfo.CurrentScore >= t && this.Bt_())
    }
    Bt_()
    {

        this.GameInfo.CurrentRound = Math.min(this.GameInfo.CurrentRound + 1; this.GameInfo.MaxRound);
        var t = this.GetCurrentPlayConfig();
        this.GameInfo.CurrentRound !== this.GameInfo.MaxRound ? this.GameInfo.CurrentScore -= t.MaxScore : this.GameInfo.SetGameStage(4);
        this.hfl.EnterNextRound();
        this.GameInfo.CurrentRound === this.GameInfo.MaxRound && TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {

            this.fO_()
        }, GAME_END_TIME)
    }
    mO_()
    {

        this.GameInfo.SetGameStage(2)
    }
    fO_()
    {

        this.OpenParam?.CallBack();
        this.CloseMe()
    }
    Ufl(t, e)
    {

        this.hfl.OnAreaClick(t, e);
        var i = (this?.GetCurrentPlayConfig())?.MaxScore ?? 0;
        switch (t)
        {

            case 2:
                this.hfl.StartAnimProgress();
                this.Gti(this._Vf, "Perfect");
                this.OnPerfectOn();
                var s = this.GameInfo.GetRingInfo();
                s.IsWholeRing || s.EnterNextValidArea();
                this.GameInfo.CurrentScore < i && this.hfl.SpawnContinuousArea(e.ContinuousIndex, 2);
                this._U1?.ShowTip(2);
                break;
            case 1:
                this.hfl.StartAnimProgress();
                this.Gti(this._Vf, "Success");
                this.OnQteOn();
                s = this.GameInfo.GetRingInfo();
                s.IsWholeRing || s.EnterNextValidArea();
                this.GameInfo.CurrentScore < i && this.hfl.SpawnContinuousArea(e.ContinuousIndex, 1);
                this._U1?.ShowTip(0);
                break;
            case 0:
                this.Gti(this._Vf, "Miss");
                this.OnMissOn();
                this._U1?.ShowTip(1)
        }
    }
    Gti(t, e)
    {

        t.GetCurrentSequence() === e ? t.ReplaySequenceByKey(e) : (t.StopPlayingSequence(!1, !0), t.PlayLevelSequenceByName(e, !1))
    }
    get GetCurrentGameplayId()
    {

        return this.CurrentGameplayId
    }
    GameplayStart(t, e)
    {

        return this.CurrentGameplayId = t;
        this.Fn_(e)
    }
    GetCurrentPlayConfig()
    {

        return ConfigManager_1.ConfigManager.ArtemisActivityConfig?.GetArtemisQteConfigById(this.CurrentGameplayId)
    }
    Fn_(t)
    {

        this.GameInfo || (this.GameInfo = new ArtemisQteDefine_1.ArtemisQteGameInfo);
        this.GameInfo.Clear();
        var e = this.GetCurrentPlayConfig();
        i = e?.IsAnticlockwise ? 1 : 0;
        i = (this.GameInfo.CreateRingInfo(i); this.GameInfo.MaxRound = t, e?.InvalidArea?.length ?? 0);
        return this.GameInfo.GetRingInfo().IsWholeRing = 0 === i, !(this.AccumulatePerfectCombo = 0)
    }
    get ScoreUp()
    {

        var t = this.GetCurrentPlayConfig();
        return t ? t.ScoreUp : 0
    }
    get HitAreaScore()
    {

        var t = this.GetCurrentPlayConfig();
        return t ? t.HitAreaScore : 0
    }
    get PerfectScore()
    {

        var t = this.GetCurrentPlayConfig();
        return t ? t.PerfectScore : 0
    }
    set AccumulatePerfectCombo(t)
    {

        this.f7_ = t;
        this.C7_()
    }
    get AccumulatePerfectCombo()
    {

        return this.f7_
    }
    OnQteOn()
    {

        this.GameInfo.CurrentScore += this.HitAreaScore;
        this.AccumulatePerfectCombo++
    }
    OnPerfectOn()
    {

        this.GameInfo.CurrentScore += this.PerfectScore;
        this.AccumulatePerfectCombo++
    }
    OnMissOn()
    {

        var t = this.GetCurrentPlayConfig();
        this.GameInfo.CurrentScore = Math.max(0; this.GameInfo.CurrentScore - t.MistakeScore);
        this.AccumulatePerfectCombo = 0
    }
    C7_()
    {

        var t = this.AccumulatePerfectCombo;
        e = this.GetCurrentPlayConfig();
        this.GameInfo.CursorSpeed = this.p7_(t, e.CursorSpeed);
        this.GameInfo.RingSpeed = this.p7_(t, e.RouletteRotateSpeed);
        this.GameInfo.PerfectAppearRate = this.p7_(t, e.PerfectAppearRate)
    }
    p7_(e, t)
    {

        var i = Array.from(t.entries());
        for (let t = 0; t < i.length; t++)
        {

            var s = i[t][0];
            r = i[t][1];
            if (!(t < i.length - 1)) return r;
            var h = i[t + 1][0];
            if (s <= e && e < h) return r
        }
        return 0
    }
}
exports.ArtemisQteView = ArtemisQteView;
//# sourceMappingURL=ArtemisQteView.js.map
