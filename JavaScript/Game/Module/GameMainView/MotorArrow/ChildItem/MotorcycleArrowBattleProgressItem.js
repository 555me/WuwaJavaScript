"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleBossHeadItem = exports.MotorcycleArrowBattleProgressItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../Core/Common/Time"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    KscEnv_1 = require("../../../../KuroSimpleCombat/KscEnv"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    PROGRESS_DURATION = 500,
    FOREVER_LEVEL_PERCOUNT = 5;
class MotorcycleArrowBattleProgressItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.DistancePressBar = void 0, this.HeadList = void 0, this.HeadItem = void 0,
            this.PlayerHead = void 0, this.PlayerTextureHead = void 0, this.BarLength = 0, this.SubBarLength =
            0, this.HeadItemList = [], this.SPe = void 0, this.tOg = -1, this.iOg = 0, this.rOg = 0, this
            .oOg = !1, this.nOg = 0, this.XVg = 0, this.YVg = 0, this.Refresh = (t, i) => {
                var e = Math.floor(t / FOREVER_LEVEL_PERCOUNT) * FOREVER_LEVEL_PERCOUNT,
                    s = (this.oOg && this.nOg !== e && (this.nOg = e, this.SPe.PlaySequencePurely("Start"), this
                        .S9g()), t - this.nOg);
                for (let t = 0; t < this.HeadItemList.length; t++) {
                    var h = this.HeadItemList[t];
                    t < s ? h.SetBossState(3) : t === s ? h.SetBossState(i ? 2 : 1) : h.SetBossState(1)
                }
            }, this.RefreshBattleState = (t, i) => {
                this.HeadItemList[t]?.SetBossState(i)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UITexture]
        ]
    }
    async OnBeforeStartAsync() {
        this.DistancePressBar = this.GetSprite(0), this.HeadList = this.GetItem(1), this.HeadItem = this
            .GetItem(2), this.PlayerHead = this.GetItem(3), this.PlayerTextureHead = this.GetTexture(4), this
            .BarLength = this.HeadList.GetHeight(), this.HeadItem.SetUIActive(!1), this.SPe =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.OnAddEventListener(), this
            .InitPlayerHead(), this.YVg = CommonParamById_1.configCommonParamById.GetFloatConfig(
                "MotorArrowBattleProgressOffsetY") ?? 0, await this.InitBossHeadItem(), this
            .UpdatePlayerHeadPos()
    }
    OnBeforeDestroy() {
        this.OnRemoveEventListener()
    }
    OnBeforeShow() {
        this.SPe.PlaySequencePurely("Start"), this.S9g(), this.sOg()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorArrowSubLevelNotify, this.Refresh),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorArrowBossStateChange, this
                .RefreshBattleState)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorArrowSubLevelNotify, this.Refresh),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorArrowBossStateChange, this
                .RefreshBattleState)
    }
    InitPlayerHead() {
        var t, i = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(),
            i = ModelManager_1.ModelManager.SceneTeamModel.GetTeamPlayerData(i)
            ?.GetCurrentGroup()
            ?.GetCurrentRole()
            ?.RoleId;
        i ? (t = (i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(i))
            .RoleHeadIconCircle, this.SetTextureShowUntilLoaded(t, this.GetTexture(4)), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(3), i.Name)) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "CommonGameMainView", 85, "[摩托战斗]获取不到当前角色id")
    }
    async InitBossHeadItem() {
        var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel,
            e = t.LevelConfig?.SubLevels;
        if (e && 0 !== e.length) {
            if (this.oOg = 2 === t.LevelConfig.LevelType, this.BarLength <= 0) Log_1.Log.CheckError() && Log_1
                .Log.Error("CommonGameMainView", 85, "[摩托战斗]获取不到进度条长度");
            else if (!(0 < this.HeadItemList.length)) {
                var s = e.length,
                    h = [];
                let i = -this.BarLength / 2;
                if (this.oOg) {
                    this.SubBarLength = this.BarLength / FOREVER_LEVEL_PERCOUNT, this.XVg =
                        FOREVER_LEVEL_PERCOUNT, Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonGameMainView",
                            85, "[摩托战斗]初始化boss头像");
                    for (let t = 0; t < FOREVER_LEVEL_PERCOUNT; t++) i += this.SubBarLength, h.push(this.oof(i))
                } else {
                    this.SubBarLength = this.BarLength / s, this.XVg = s, Log_1.Log.CheckDebug() && Log_1.Log
                        .Debug("CommonGameMainView", 85, "[摩托战斗]初始化boss头像");
                    for (let t = 0; t < s; t++) i += this.SubBarLength, h.push(this.oof(i))
                }
                await Promise.all(h), this.Refresh(t.SubLevelIndex, t.IsInBossBattle)
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("CommonGameMainView", 85, "[摩托战斗]获取不到子关卡配置")
    }
    async oof(t) {
        var i = new MotorcycleBossHeadItem,
            e = LguiUtil_1.LguiUtil.CopyItem(this.HeadItem, this.HeadList);
        e.SetAnchorOffsetY(t), this.HeadItemList.push(i), await i.CreateByActorAsync(e.GetOwner()), i
            .SetBossState(1)
    }
    OnTick(t) {
        this.UpdatePlayerHeadPos(), 0 < this.iOg && this.iOg <= Time_1.Time.Now && this.aOg()
    }
    UpdatePlayerHeadPos() {
        var i = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel;
        if (i) {
            var e = i.SubLevelIndex - this.nOg;
            let t = 0;
            0 < i.EndDistance && (s = KscEnv_1.KscEnv.KscWorld?.SceneMovement?.MoveDistance ?? 0, t =
                MathUtils_1.MathUtils.Clamp(s / i.EndDistance, 0, 1));
            var s = -this.BarLength / 2 + (e + t) * this.SubBarLength + this.YVg;
            this.PlayerHead?.SetAnchorOffsetY(s), 0 < this.XVg && (i = (e + t) / this.XVg, this.DistancePressBar
                ?.SetFillAmount(i))
        }
    }
    sOg() {
        1 < this.HeadItemList.length ? (this.rOg = PROGRESS_DURATION / (this.HeadItemList.length - 1), this
                .iOg = Time_1.Time.Now + this.rOg) : (this.rOg = 0, this.iOg = 0), this.tOg = this.HeadItemList
            .length, this.aOg()
    }
    aOg() {
        this.tOg--, this.tOg >= this.HeadItemList.length || this.tOg < 0 ? this.iOg = -1 : (this.iOg = Time_1
            .Time.Now + this.rOg, this.HeadItemList[this.tOg].ShowAsync())
    }
    S9g() {
        var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel;
        if (t) {
            var i = t.BossIconPathList;
            for (let t = 0; t < this.HeadItemList.length; t++) {
                var e = this.HeadItemList[t],
                    s = t + this.nOg;
                e.SetBossIconPath(i[s])
            }
        }
    }
}
exports.MotorcycleArrowBattleProgressItem = MotorcycleArrowBattleProgressItem;
class MotorcycleBossHeadItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.BossState = 0, this.Attack = void 0, this.BossHead = void 0, this.HeadBase =
            void 0, this.BossIcon = void 0, this.FinishIcon = void 0, this.StateAttack = void 0, this.$pt =
            void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UIItem]
        ]
    }
    OnStart() {
        this.Attack = this.GetItem(0), this.BossHead = this.GetTexture(1), this.HeadBase = this.GetSprite(2),
            this.BossIcon = this.GetSprite(3), this.FinishIcon = this.GetSprite(4), this.StateAttack = this
            .GetItem(5), this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {
        this.$pt.Clear(), this.$pt = void 0
    }
    SetBossIconPath(t) {
        this.SetTextureByPath(t, this.BossHead)
    }
    SetBossState(t, i = !1) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonGameMainView", 85, "[摩托战斗]设置boss头像状态", ["state", t], [
            "prevState", this.BossState
        ]), this.BossState === t && !i || (this.BossState = t, this.Refresh())
    }
    Refresh() {
        var t;
        this.$pt.StopPlayingSequence(), 1 === this.BossState ? (this.SetSpriteByPath(ConfigManager_1
                    .ConfigManager.UiResourceConfig.GetResourcePath("SP_HeadBgNor"), this.HeadBase, !0), this
                .FinishIcon?.SetUIActive(!1), this.StateAttack?.SetUIActive(!0), this.$pt.PlaySequencePurely(
                    "Start"), this.BossHead?.SetChangeColor(!1)) : 2 === this.BossState ? (this.SetSpriteByPath(
                    ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_HeadBgNor"), this
                    .HeadBase, !0), this.FinishIcon?.SetUIActive(!1), this.StateAttack?.SetUIActive(!0), this
                .$pt.PlaySequencePurely("Trigger"), this.BossHead?.SetChangeColor(!1)) : 3 === this.BossState &&
            (this.FinishIcon?.SetUIActive(!0), this.StateAttack?.SetUIActive(!1), this.SetSpriteByPath(
                    ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_HeadBgSuccess"), this
                    .HeadBase, !0), this.$pt.PlaySequencePurely("Defeat"), t = UE.Color.FromHex("375454"), this
                .BossHead?.SetChangeColor(!0, t))
    }
}
exports.MotorcycleBossHeadItem = MotorcycleBossHeadItem;
//# sourceMappingURL=MotorcycleArrowBattleProgressItem.js.map
