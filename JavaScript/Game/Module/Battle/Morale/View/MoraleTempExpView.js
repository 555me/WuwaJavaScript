"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MoraleTempExpView = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
BattleVisibleChildView_1 = require("../../../BattleUi/Views/BattleChildView/BattleVisibleChildView");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
EXP_UNIT_COUNT = 10;
EXP_PROGRESS_STEP = 1 / EXP_UNIT_COUNT;
EXP_UNIT_TWEEN_INTERVAL = 20;
CROSS_LEVEL_DIFF = 3;
class MoraleTempExpView extends BattleVisibleChildView_1.BattleVisibleChildView
{

    constructor()
    {

        super(...arguments);
        this.RL1 = void 0;
        this.jH1 = void 0;
        this.HH1 = void 0;
        this.Agu = void 0;
        this.$H1 = [];
        this.SPe = void 0;
        this.Wft = 1;
        this.iki = 1;
        this.UQ = 1;
        this.DL1 = 0;
        this.BL1 = !0;
        this.WH1 = -1;
        this.QH1 = void 0;
        this.U0n = 0;
        this.Pgu = !1;
        this.xgu = EXP_UNIT_TWEEN_INTERVAL;
        this.mRu = CROSS_LEVEL_DIFF;
        this.KH1 = (i, s, e, h) =>
        {

            if (this.GetVisible() && (i !== s || e !== h))
            {

                var r;
                a = ModelManager_1.ModelManager.MoraleBattleModel;
                if (h === e ? this.BL1 = i < s : (this.BL1 = e < h; this.UQ = a.GetTempMoraleMaxLevel()); this.BL1)
                {

                    let t = !1;
                    2 !== this.U0n && h - e >= this.mRu && (t = !0), 0 !== this.U0n || t ? 2 === this.U0n || t ? (this.DL1 = a.GetTempMoraleExpProgress(); this.Wft = h; this.iki = h, t && this.Ugu()) : 1 === this.U0n ? (this.DL1 = a.GetTempMoraleExpProgress(); this.iki = h) : 4 !== this.U0n && 3 !== this.U0n || (this.DL1 = a.GetTempMoraleExpProgress(); this.iki = h; this.Pgu = !0) : (s = a.GetTempLevelExpRange(e); r = a.GetTempMoraleLevelUpExp(e); i = (i - s[0]) / r; this.DL1 = a.GetTempMoraleExpProgress(); this.Wft = e; this.iki = h; this.HW1(e); this.XH1(i); this.YH1(!0))
                }
                else this.DL1 = a.GetTempMoraleExpProgress();
                this.Wft = h;
                this.iki = h;
                this.XH1(this.DL1, 3);
                this.HW1(h);
                e === h ? this.kyu() : this.Dgu()
            }
        };
        this.$xt = t =>
        {

            "YJ" === t && 2 === this.U0n ? (this.U0n = 0; this.FL1(); this.XH1(this.DL1); this.HW1(this.iki); this.Agu?.SetUIActive(!1); this.iki === this.UQ && this.Bgu()) : ("Decline" === t && 4 === this.U0n || "Decline01" === t && 3 === this.U0n) && (this.U0n = 0; this.Pgu) && (this.YH1(); this.Pgu = !1)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIArtText], [1, UE.UISprite], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem]]
    }
    async OnCreateAsync()
    {

        var i = [];
        for (let t = 0; t < EXP_UNIT_COUNT; t++) i.push(this.zH1());
        await Promise.all(i)
    }
    OnStart()
    {

        super.OnStart();
        this.InitChildType(11);
        this.Ore();
        this.UQ = ModelManager_1.ModelManager.MoraleBattleModel.GetTempMoraleMaxLevel();
        this.xgu = Math.max(EXP_UNIT_TWEEN_INTERVAL, CommonParamById_1.configCommonParamById.GetIntConfig("MoraleTempExpUnitInterval") ?? EXP_UNIT_TWEEN_INTERVAL);
        this.mRu = CommonParamById_1.configCommonParamById.GetIntConfig("MoraleTempExpCrossLevel") ?? CROSS_LEVEL_DIFF;
        this.RL1 = this.GetArtText(0);
        this.jH1 = this.GetItem(2);
        this.HH1 = this.GetSprite(1);
        this.HH1?.SetUIActive(!1);
        this.GetItem(3)?.SetUIActive(!1);
        this.Agu = this.GetItem(4);
        this.Agu?.SetUIActive(!1);
        var i = new Rotator_1.Rotator(0, 180, 0);
        for (let t = 0; t < this.$H1.length; t++)
        {

            var s = this.$H1[t];
            s.SetIndex(t), t % 2 == 1 && s.GetRootItem().SetUIRelativeRotation(i.ToUeRotator());
            s.GetRootItem().SetUIParent(this.jH1)
        }
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.SPe.BindSequenceCloseEvent(this.$xt)
    }
    OnBeforeDestroy()
    {

        for (const t of this.$H1) t.Clean();
        this.$H1.length = 0, super.OnBeforeDestroy()
    }
    Reset()
    {

        this.kre(), super.Reset()
    }
    async zH1()
    {

        var t = new MoraleTempExpUnit;
        this.$H1.push(t), await t.CreateByResourceIdAsync("UiItem_MoraleFightBarArrow")
    }
    Ore()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMoraleTempExpChanged; this.KH1)
    }
    kre()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMoraleTempExpChanged; this.KH1)
    }
    OnShowBattleChildView()
    {

        this.GL1()
    }
    OnHideBattleChildView()
    {

        this.kgu();
        this.U0n = 0
    }
    GL1()
    {

        var t = ModelManager_1.ModelManager.MoraleBattleModel;
        t = (this.Wft = t.GetTempMoraleLevel(); this.iki = this.Wft; this.DL1 = t.GetTempMoraleExpProgress(); this.UQ = t.GetTempMoraleMaxLevel(); this.XH1(this.DL1); this.HW1(this.iki); this.iki === this.UQ);
        this.Agu?.SetUIActive(t);
        this.HH1?.SetUIActive(t)
    }
    HW1(t)
    {

        t = ModelManager_1.ModelManager.MoraleBattleModel.GetMoraleLevel() + t;
        this.RL1?.SetText(t.toString())
    }
    FL1()
    {

        this.SPe?.PlaySequencePurely("Up")
    }
    Ugu()
    {

        this.kgu();
        this.SPe?.PlaySequencePurely("YJ");
        this.Agu?.SetUIActive(!0);
        this.U0n = 2
    }
    kyu()
    {

        this.kgu();
        this.SPe?.PlaySequencePurely("Decline01");
        this.jH1?.SetUIActive(!0);
        this.Agu?.SetUIActive(!1);
        this.HH1?.SetUIActive(!1);
        this.U0n = 3
    }
    Dgu()
    {

        this.kgu();
        this.SPe?.PlaySequencePurely("Decline");
        this.jH1?.SetUIActive(!0);
        this.Agu?.SetUIActive(!1);
        this.HH1?.SetUIActive(!1);
        this.U0n = 4
    }
    Bgu()
    {

        this.kgu();
        this.SPe?.PlaySequencePurely("MaxStart");
        this.Agu?.SetUIActive(!0);
        this.HH1?.SetUIActive(!0);
        this.U0n = 5
    }
    kgu()
    {

        switch (this.U0n)
        {

            case 2:
                this.SPe?.IsPlayingSequence("YJ") && this.SPe?.StopSequenceByKey("YJ", !1, !0);
                break;
            case 3:
                this.SPe?.IsPlayingSequence("Decline01") && this.SPe?.StopSequenceByKey("Decline01", !1, !0);
                break;
            case 4:
                this.SPe?.IsPlayingSequence("Decline") && this.SPe?.StopSequenceByKey("Decline", !1, !0);
                break;
            case 5:
                this.SPe?.IsPlayingSequence("MaxStart") && this.SPe?.StopSequenceByKey("MaxStart", !1, !0);
                this.RootActor?.StopSequenceByKey("MaxLoop")
        }
    }
    XH1(t, i)
    {

        this.WH1 = -1;
        for (const s of this.$H1) s.Reset(), s.IsShowUnit(t) ? (this.WH1 = s.Index; s.ShowUnit(), i && s.PlayTweenAnim(i)) : s.HideUnit()
    }
    YH1(i = !1)
    {

        let s = this.BL1 ? this.WH1 + 1 : this.WH1 - 1;
        if (i && !this.BL1 && (s += 1), s >= EXP_UNIT_COUNT) this.Wft !== this.iki ? (this.Wft += 1; this.HW1(this.Wft); this.XH1(0); this.FL1(); this.Wft === this.UQ ? this.Bgu() : this.YH1()) : this.Wft === this.UQ - 1 && 1 === this.DL1 ? this.Bgu() : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67, "[MoraleTempExpView]进度动画播放有问题"); this.U0n = 0);
        else if (s < 0) this.Wft !== this.iki ? (--this.Wft; this.HW1(this.Wft); this.XH1(1); this.YH1(!0)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67, "[MoraleTempExpView]进度动画播放有问题"); this.U0n = 0);
        else
        {

            i = this.$H1[s];
            let t = this.DL1;
            this.Wft < this.iki ? t = 1 : this.Wft > this.iki && (t = 0);
            this.BL1 ? i.IsShowUnit(t) ? (this.WH1 = s; i.ShowUnit(), i.PlayTweenIn(); this.JH1(); this.U0n = 1) : this.U0n = 0 : i.IsHideUnit(t) && (this.WH1 = s, i.HideUnit(); this.JH1())
        }
    }
    JH1()
    {

        this.Ogu();
        this.QH1 = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {

            this.QH1 = void 0;
            this.YH1()
        }, Math.max(TimerSystem_1.MIN_TIME; this.xgu))
    }
    Ogu()
    {

        this.QH1 && TimerSystem_1.GameplayTimerSystem.Remove(this.QH1);
        this.QH1 = void 0
    }
    ShowBattleVisibleChildView()
    {

        super.ShowBattleVisibleChildView(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMoraleTempExpViewVisibleChanged, !0)
    }
    HideBattleVisibleChildView()
    {

        super.HideBattleVisibleChildView(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMoraleTempExpViewVisibleChanged, !1)
    }
}
exports.MoraleTempExpView = MoraleTempExpView;
class MoraleTempExpUnit extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.ZH1 = void 0;
        this.e$1 = void 0;
        this.qgu = void 0;
        this.$W1 = void 0;
        this.Index = 0;
        this.cvl = 0;
        this.t$1 = !1;
        this.i$1 = !1;
        this.Ggu = !1
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem]]
    }
    OnStart()
    {

        super.OnStart();
        this.SetUiActive(!1);
        var i = this.GetItem(1)?.GetOwner()?.K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass());
        if (i)
            for (let t = 0; t < i?.Num(); t++)
            {

                var s = i.Get(t);
                this.ZH1 || (this.ZH1 = []);
                this.ZH1.push(s)
            }
        var e = this.GetItem(2)?.GetOwner()?.K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass());
        if (e)
            for (let t = 0; t < e?.Num(); t++)
            {

                var h = e.Get(t);
                this.e$1 || (this.e$1 = []);
                this.e$1.push(h)
            }
        var r = this.GetItem(4)?.GetOwner()?.K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass());
        if (r)
            for (let t = 0; t < r?.Num(); t++)
            {

                var a = r.Get(t);
                this.qgu || (this.qgu = []);
                this.qgu.push(a)
            }
        this.$W1 = this.GetSprite(0)
    }
    Clean()
    {

        this.ZH1 = void 0;
        this.e$1 = void 0
    }
    SetIndex(t)
    {

        this.Index = t;
        this.cvl = t * EXP_PROGRESS_STEP
    }
    IsShowUnit(t)
    {

        return t > this.cvl
    }
    IsHideUnit(t)
    {

        return t <= this.cvl
    }
    Reset()
    {

        this.i$1 && (this.StopTweenOut(); this.$W1?.SetAlpha(1));
        this.Ggu;
        this.t$1 = !1;
        this.i$1 = !1;
        this.Ggu = !1
    }
    ShowUnit()
    {

        this.SetUiActive(!0)
    }
    HideUnit(t = 0)
    {

        this.SetUiActive(!1)
    }
    PlayTweenIn()
    {

        if (this.ZH1 && !this.t$1)
        {

            this.t$1 = !0;
            for (const t of this.ZH1) t.Play()
        }
    }
    PlayTweenOut()
    {

        if (this.e$1 && !this.i$1)
        {

            this.i$1 = !0;
            for (const t of this.e$1) t.Play()
        }
    }
    PlayTweenRed()
    {

        if (this.qgu)
        {

            this.Ggu = !0;
            for (const t of this.qgu) t.Play()
        }
    }
    StopTweenOut()
    {

        if (this.e$1 && this.i$1)
        {

            this.i$1 = !1;
            for (const t of this.e$1) t.Stop()
        }
    }
    PlayTweenAnim(t)
    {

        switch (t)
        {

            case 0:
                this.PlayTweenIn();
                break;
            case 1:
                this.PlayTweenOut();
                break;
            case 3:
                this.PlayTweenRed()
        }
    }
}
//# sourceMappingURL=MoraleTempExpView.js.map
