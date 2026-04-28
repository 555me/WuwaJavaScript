"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingScoreItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    RogueScoreMachine_1 = require("../../../HudUnit/HudUnit/RogueScoreMachine"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    BaseScoreItem_1 = require("./BaseScoreItem"),
    scoreSpritePathList = ["/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity33/BossPiling/Game/SP_BossPilingGameScoreBGrey.SP_BossPilingGameScoreBGrey", "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity33/BossPiling/Game/SP_BossPilingGameScoreB.SP_BossPilingGameScoreB", "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity33/BossPiling/Game/SP_BossPilingGameScoreA.SP_BossPilingGameScoreA", "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity33/BossPiling/Game/SP_BossPilingGameScoreS.SP_BossPilingGameScoreS", "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity33/BossPiling/Game/SP_BossPilingGameScoreSS.SP_BossPilingGameScoreSS"];
class BossPilingScoreItem extends BaseScoreItem_1.BaseScoreItem {
    constructor() {
        super(...arguments), this.R7C = -1, this.L7C = -1, this.b7C = void 0, this.w7C = void 0, this.P7C = [], this.A7C = 0, this.U7C = 0, this.D7C = new RogueScoreMachine_1.RogueScoreMachine, this.Pst = void 0, this.x7C = void 0, this.B7C = void 0, this.Dmt = void 0, this.k7C = void 0, this.q7C = [], this.SPe = void 0, this.G7C = !1, this.hXC = void 0, this.FWe = () => {
            this.dSe(), this.xHe();
            var [i] = this.lXC();
            0 === i ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "Boss打桩评分初始化: Loading结束时效评分数据已无效") : this.RootItem.IsUIActiveSelf() ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "Boss打桩评分初始化: 已激活") : (this.ShowScore(), this.OnTick(0))
        }, this.HIn = (e, t) => {
            if (this.R7C !== e)
                if (this.R7C = e, this.b7C !== t && (t && this.b7C && (this.SPe?.PlayLevelSequenceByName("GradeChange"), t.Level === this.U7C ? (this.G7C = !0, this.SPe?.PlayLevelSequenceByName("SS_In")) : this.G7C && (this.G7C = !1, this.SPe?.PlayLevelSequenceByName("SS_Out"))), this.b7C = t), this.W7C(e)) this.Fst(1);
                else if (t) {
                var s = t.LowerUpperLimits[0],
                    t = t.LowerUpperLimits[1];
                let i = 0;
                i = t === s ? 1 : (i = (e - s) / (t - s), Math.min(i, 1)), this.Fst(i)
            }
        }, this.AIf = (i, e) => {
            "Sequence_Grade_Change" === e && this.O7C(this.w7C.Level)
        }, this.yIn = () => {}, this.F7C = new UE.FName("MainTexRotate"), this.N7C = new UE.FName("MaskAngle"), this.V7C = new UE.LinearColor(.5, .5, .5, 1), this.H7C = -1, this.SX1 = void 0, this.j7C = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UISprite],
            [4, UE.UIText]
        ]
    }
    async OnCreateAsync() {
        var e = [];
        for (let i = 0; i < scoreSpritePathList.length; i++) e.push(this.OBC(scoreSpritePathList[i], i, this.q7C));
        await Promise.all(e)
    }
    async OBC(i, e, t) {
        const s = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.LGUISpriteData_BaseObject, i => {
            t[e] = i, s.SetResult()
        }, 103), s.Promise
    }
    OnStart() {
        super.OnStart(), this.Pst = this.GetSprite(0), this.x7C = this.GetSprite(1), this.B7C = this.GetTexture(2), this.Dmt = this.GetSprite(3), this.k7C = this.GetText(4), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.RootActor.OnSequencePlayEvent.Bind(this.AIf), this.Fst(0), this.D7C.SetUpdateCallback(this.HIn, this.yIn), this.oDu()
    }
    OnBeforeDestroy() {
        this.SPe.Clear(), this.SPe = void 0, this.dSe(), this.xHe(), super.OnBeforeDestroy()
    }
    async OnShowAsyncImplementImplement() {
        await this.SPe.PlaySequenceAsync("Start", new CustomPromise_1.CustomPromise)
    }
    async OnHideAsyncImplementImplement() {
        await this.SPe.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise)
    }
    lXC() {
        for (var [i, e] of ModelManager_1.ModelManager.BattleScoreModel.GetScoreMap())
            if (0 < e && this.IsValidScore(i)) return [i, e];
        for (var [t, s] of ModelManager_1.ModelManager.BattleScoreModel.GetScoreEnableMap())
            if (s && this.IsValidScore(t)) return [t, 0];
        return [0, 0]
    }
    oDu() {
        var [i, e] = this.lXC();
        0 !== i && this.OnBattleScoreChanged(i, e), 0 === i ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.k7C, "BossPilingActivity_Dungeon20", "0") : ModelManager_1.ModelManager.GameModeModel.Loading ? this._XC() : (this.ShowScore(), this.OnTick(0))
    }
    xHe() {
        this.hXC && (TimerSystem_1.TimerSystem.Remove(this.hXC), this.hXC = void 0)
    }
    _XC() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.FWe), this.hXC = TimerSystem_1.TimerSystem.Delay(() => {
            this.xHe(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "Boss打桩评分初始化: 超时尝试激活"), this.FWe()
        }, 5e3)
    }
    dSe() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.FWe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.FWe)
    }
    OnBattleScoreChanged(i, e) {
        this.IsHideOrHiding && this.ShowScore(), this.iUl(i, e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "Boss打桩评分变化", ["id", i], ["score", e], ["nextLv", this.w7C?.Level]), this.w7C && (this.$7C(e, this.w7C), this.SetUiActive(!0))
    }
    $7C(i, e) {
        this.D7C.UpdateTargetScore(i, e), this.W7C(i) ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.k7C, "BossPilingActivity_Dungeon20", i) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.k7C, "BossPilingActivity_Dungeon19", i, this.K7C(e))
    }
    W7C(i) {
        return i >= this.A7C
    }
    K7C(i) {
        return i ? this.P7C[i.Level - 1] : 0
    }
    O7C(i) {
        i = this.q7C[i - 1];
        i && this.Dmt.SetSprite(i)
    }
    Fst(i) {
        this.Pst.SetFillAmount(i), this.x7C.SetFillAmount(i), this.V7C.A = MathUtils_1.MathUtils.Lerp(.25, -.75, i), this.B7C.SetCustomMaterialVectorParameter(this.F7C, this.V7C);
        i = .5 < i ? .5 : 0;
        i !== this.H7C && (this.B7C.SetCustomMaterialScalarParameter(this.N7C, i), this.H7C = i)
    }
    OnTick(i) {
        this.D7C.Tick(i)
    }
    IsValidScore(i) {
        i = ModelManager_1.ModelManager.BattleScoreModel?.GetScoreConfig(i);
        return !(!i || 10 !== i.Type)
    }
    ShowScore() {
        super.ShowScore(), this.O7C(1), this.Fst(0), this.Show()
    }
    HideScore() {
        super.HideScore(), this.Txl(), this.D7C?.ResetScore(), this.Hide()
    }
    OnShowFirstTime() {
        this.IsScoreEnable && 0 < this.R7C && this.ShowScore()
    }
    iUl(e, i) {
        e = ModelManager_1.ModelManager.BattleScoreModel?.GetScoreConfig(e);
        if (e) {
            e = e.LevelGroupId;
            if (this.L7C !== e) {
                this.L7C = e;
                e = ConfigManager_1.ConfigManager.BattleScoreConfig.GetBattleScoreActionConfigByGroupId(e);
                if (!(this.SX1 = e) || 0 === e.length) return;
                let i = void 0;
                this.P7C.length = 0;
                for (const t of e) this.P7C.push(t.LowerUpperLimits[1]), (!i || i.LowerUpperLimits[0] < t.LowerUpperLimits[0]) && (i = t);
                this.P7C.sort((i, e) => i - e), (this.j7C = i) && (this.A7C = i.LowerUpperLimits[0], this.U7C = i.Level)
            }
            if (this.SX1) {
                for (const s of this.SX1)
                    if (i >= s.LowerUpperLimits[0] && i < s.LowerUpperLimits[1]) {
                        this.w7C = s;
                        break
                    } this.j7C && i >= this.j7C.LowerUpperLimits[1] && (this.w7C = this.j7C)
            }
        }
    }
    Txl() {
        this.R7C = -1, this.L7C = -1, this.w7C = void 0, this.b7C = void 0
    }
}
exports.BossPilingScoreItem = BossPilingScoreItem;
//# sourceMappingURL=BossPilingScoreItem.js.map