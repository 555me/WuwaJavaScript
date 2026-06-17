"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BossPilingScoreItem = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
RogueScoreMachine_1 = require("../../../HudUnit/HudUnit/RogueScoreMachine");
LguiUtil_1 = require("../../../Util/LguiUtil");
BaseScoreItem_1 = require("./BaseScoreItem");
scoreSpritePathList = ["/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity33/BossPiling/Game/SP_BossPilingGameScoreBGrey.SP_BossPilingGameScoreBGrey", "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity33/BossPiling/Game/SP_BossPilingGameScoreB.SP_BossPilingGameScoreB", "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity33/BossPiling/Game/SP_BossPilingGameScoreA.SP_BossPilingGameScoreA", "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity33/BossPiling/Game/SP_BossPilingGameScoreS.SP_BossPilingGameScoreS", "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity33/BossPiling/Game/SP_BossPilingGameScoreSS.SP_BossPilingGameScoreSS"];
class BossPilingScoreItem extends BaseScoreItem_1.BaseScoreItem
{

    constructor()
    {

        super(...arguments);
        this.MKC = -1;
        this.EKC = -1;
        this.IKC = void 0;
        this.TKC = void 0;
        this.RKC = [];
        this.LKC = 0;
        this.bKC = 0;
        this.wKC = new RogueScoreMachine_1.RogueScoreMachine;
        this.Pst = void 0;
        this.PKC = void 0;
        this.AKC = void 0;
        this.Dmt = void 0;
        this.UKC = void 0;
        this.DKC = [];
        this.SPe = void 0;
        this.xKC = !1;
        this.Xtp = void 0;
        this.FWe = () =>
        {

            this.dSe();
            this.xHe();
            var [i] = this.Ytp();
            0 === i ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "Boss打桩评分初始化: Loading结束时效评分数据已无效") : this.RootItem.IsUIActiveSelf() ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "Boss打桩评分初始化: 已激活") : (this.ShowScore(); this.OnTick(0))
        };
        this.HIn = (e, t) =>
        {

            if (this.MKC !== e)
                if (this.MKC = e; this.IKC !== t && (t && this.IKC && (this.SPe?.PlayLevelSequenceByName("GradeChange"); t.Level === this.bKC ? (this.xKC = !0; this.SPe?.PlayLevelSequenceByName("SS_In")) : this.xKC && (this.xKC = !1; this.SPe?.PlayLevelSequenceByName("SS_Out"))); this.IKC = t); this.FKC(e)) this.Fst(1);
                else if (t)
            {

                var s = t.LowerUpperLimits[0];
                t = t.LowerUpperLimits[1];
                let i = 0;
                i = t === s ? 1 : (i = (e - s) / (t - s), Math.min(i, 1));
                this.Fst(i)
            }
        };
        this.AIf = (i, e) =>
        {

            "Sequence_Grade_Change" === e && this.BKC(this.TKC.Level)
        };
        this.yIn = () =>
        {};
        this.lGC = new UE.FName("MainTexRotate");
        this._GC = new UE.FName("MaskAngle");
        this.kKC = new UE.LinearColor(.5, .5, .5, 1);
        this.qKC = -1;
        this.SX1 = void 0;
        this.GKC = void 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UISprite], [2, UE.UITexture], [3, UE.UISprite], [4, UE.UIText]]
    }
    async OnCreateAsync()
    {

        var e = [];
        for (let i = 0; i < scoreSpritePathList.length; i++) e.push(this.FGC(scoreSpritePathList[i], i; this.DKC));
        await Promise.all(e)
    }
    async FGC(i, e, t)
    {

        const s = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.LGUISpriteData_BaseObject; i =>
        {

            t[e] = i;
            s.SetResult()
        }, 103), s.Promise
    }
    OnStart()
    {

        super.OnStart();
        this.Pst = this.GetSprite(0);
        this.PKC = this.GetSprite(1);
        this.AKC = this.GetTexture(2);
        this.Dmt = this.GetSprite(3);
        this.UKC = this.GetText(4);
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.RootActor.OnSequencePlayEvent.Bind(this.AIf);
        this.Fst(0);
        this.wKC.SetUpdateCallback(this.HIn; this.yIn);
        this.oDu()
    }
    OnBeforeDestroy()
    {

        this.SPe.Clear();
        this.SPe = void 0;
        this.dSe();
        this.xHe(), super.OnBeforeDestroy()
    }
    async OnShowAsyncImplementImplement()
    {

        await this.SPe.PlaySequenceAsync("Start", new CustomPromise_1.CustomPromise)
    }
    async OnHideAsyncImplementImplement()
    {

        await this.SPe.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise)
    }
    Ytp()
    {

        for (var [i, e] of ModelManager_1.ModelManager.BattleScoreModel.GetScoreMap())
            if (0 < e && this.IsValidScore(i)) return [i, e];
        for (var [t, s] of ModelManager_1.ModelManager.BattleScoreModel.GetScoreEnableMap())
            if (s && this.IsValidScore(t)) return [t, 0];
        return [0, 0]
    }
    oDu()
    {

        var [i, e] = this.Ytp();
        0 !== i && this.OnBattleScoreChanged(i, e);
        0 === i ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.UKC, "BossPilingActivity_Dungeon20", "0") : ModelManager_1.ModelManager.GameModeModel.Loading ? this.ztp() : (this.ShowScore(); this.OnTick(0))
    }
    xHe()
    {

        this.Xtp && (TimerSystem_1.TimerSystem.Remove(this.Xtp); this.Xtp = void 0)
    }
    ztp()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading; this.FWe);
        this.Xtp = TimerSystem_1.TimerSystem.Delay(() =>
        {

            this.xHe(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "Boss打桩评分初始化: 超时尝试激活");
            this.FWe()
        }, 5e3)
    }
    dSe()
    {

        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.WorldDoneAndCloseLoading; this.FWe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading; this.FWe)
    }
    OnBattleScoreChanged(i, e)
    {

        this.IsHideOrHiding && this.ShowScore();
        this.iUl(i, e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "Boss打桩评分变化", ["id", i], ["score", e], ["nextLv";
this.TKC?.Level]);
        this.TKC && (this.OKC(e; this.TKC); this.SetUiActive(!0))
    }
    OKC(i, e)
    {

        this.wKC.UpdateTargetScore(i, e);
        this.FKC(i) ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.UKC, "BossPilingActivity_Dungeon20", i) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.UKC, "BossPilingActivity_Dungeon19", i; this.NKC(e))
    }
    FKC(i)
    {

        return i >= this.LKC
    }
    NKC(i)
    {

        return i ? this.RKC[i.Level - 1] : 0
    }
    BKC(i)
    {

        i = this.DKC[i - 1];
        i && this.Dmt.SetSprite(i)
    }
    Fst(i)
    {

        this.Pst.SetFillAmount(i);
        this.PKC.SetFillAmount(i);
        this.kKC.A = MathUtils_1.MathUtils.Lerp(.25, -.75, i);
        this.AKC.SetCustomMaterialVectorParameter(this.lGC; this.kKC);
        i = .5 < i ? .5 : 0;
        i !== this.qKC && (this.AKC.SetCustomMaterialScalarParameter(this._GC, i); this.qKC = i)
    }
    OnTick(i)
    {

        this.wKC.Tick(i)
    }
    IsValidScore(i)
    {

        i = ModelManager_1.ModelManager.BattleScoreModel?.GetScoreConfig(i);
        return !(!i || 10 !== i.Type)
    }
    ShowScore()
    {

        super.ShowScore();
        this.BKC(1);
        this.Fst(0);
        this.Show()
    }
    HideScore()
    {

        super.HideScore();
        this.Txl();
        this.wKC?.ResetScore();
        this.Hide()
    }
    OnShowFirstTime()
    {

        this.IsScoreEnable && 0 < this.MKC && this.ShowScore()
    }
    iUl(e, i)
    {

        e = ModelManager_1.ModelManager.BattleScoreModel?.GetScoreConfig(e);
        if (e)
        {

            e = e.LevelGroupId;
            if (this.EKC !== e)
            {

                this.EKC = e;
                e = ConfigManager_1.ConfigManager.BattleScoreConfig.GetBattleScoreActionConfigByGroupId(e);
                if (!(this.SX1 = e) || 0 === e.length) return;
                let i = void 0;
                this.RKC.length = 0;
                for (const t of e) this.RKC.push(t.LowerUpperLimits[1]), (!i || i.LowerUpperLimits[0] < t.LowerUpperLimits[0]) && (i = t);
                this.RKC.sort((i, e) => i - e), (this.GKC = i) && (this.LKC = i.LowerUpperLimits[0]; this.bKC = i.Level)
            }
            if (this.SX1)
            {

                for (const s of this.SX1)
                    if (i >= s.LowerUpperLimits[0] && i < s.LowerUpperLimits[1])
                    {

                        this.TKC = s;
                        break
                    } this.GKC && i >= this.GKC.LowerUpperLimits[1] && (this.TKC = this.GKC)
            }
        }
    }
    Txl()
    {

        this.MKC = -1;
        this.EKC = -1;
        this.TKC = void 0;
        this.IKC = void 0
    }
}
exports.BossPilingScoreItem = BossPilingScoreItem;
//# sourceMappingURL=BossPilingScoreItem.js.map
