"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.EncirclePlayMapItemView = void 0;
const UE = require("ue"),
    EncircleHexType_1 = require("../../../../../../Core/Define/Config/SubType/EncircleHexType"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    EncircleDefine_1 = require("../EncircleDefine"),
    EncirclePlayLevelController_1 = require("../EncirclePlayLevelController");
class EncirclePlayMapItemView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Ubg = void 0, this.xbg = void 0, this._Vf = void 0, this.E9 = void 0, this
            .GTg = e => {
                EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance()
                    .ClickMapItem(this.Ubg, this.xbg) || this.SetTabToggle(0)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UITexture],
            [5, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.GTg]
        ]
    }
    OnStart() {
        this.E9 = void 0, this._Vf = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeShow() {
        this.GetItem(2)
            ?.SetUIActive(!1)
    }
    SetPos(e, i) {
        this.Ubg = e, this.xbg = i
    }
    GetType() {
        return this.E9
    }
    UTt(e) {
        var i = this.GetSprite(1);
        this.SetSpriteByPath(e, i, !1)
    }
    ChangeNorMap(e, r = void 0) {
        const s = ConfigManager_1.ConfigManager.ActivityEncircleConfig?.GetMapItemResource(e),
            l = this.E9,
            n = ConfigManager_1.ConfigManager.ActivityEncircleConfig?.GetMapItemType(e);
        e = (this.E9 = n) === EncircleHexType_1.EncircleHexType.Plain, this.GetExtendToggle(0)
            ?.SetToggleState(e ? 0 : 2), e = () => {
                this.aVg();
                var e, i, t = this.OQg(n, l);
                this.GQg(n, l), this.FQg(n, l), this.NQg(n, l), n === EncircleHexType_1.EncircleHexType
                    .LimitWall && r ? (e = EncirclePlayLevelController_1.EncirclePlayLevelController
                        .GetInstance()
                        .GetCurrentRound(), i = EncirclePlayLevelController_1.EncirclePlayLevelController
                        .GetInstance()
                        .GetLimitWallByPosKey(r)
                        .LimitRound, i = this.hVg(i - e), this.UTt(i)) : t || this.UTt(s)
            };
        n === EncircleHexType_1.EncircleHexType.Monster && l === EncircleHexType_1.EncircleHexType.Trap ?
            TimerSystem_1.GameplayTimerSystem.Delay(e, 500) : e()
    }
    OQg(e, i) {
        let t = !1;
        return e === EncircleHexType_1.EncircleHexType.Plain && i === EncircleHexType_1.EncircleHexType
            .LimitWall && (this.GetSprite(3)
                ?.SetAlpha(0), this.GetItem(3)
                ?.SetUIActive(!0), this._Vf.PlayLevelSequenceByName("Ice"), t = !0), t
    }
    GQg(e, i) {
        e === EncircleHexType_1.EncircleHexType.Wall && (this.GetItem(3)
            ?.SetUIActive(!0), this._Vf.PlayLevelSequenceByName("Start"))
    }
    FQg(e, i) {
        e === EncircleHexType_1.EncircleHexType.Trap && this.GetItem(3)
            ?.SetUIActive(!0)
    }
    NQg(e, i) {
        e === EncircleHexType_1.EncircleHexType.DifficultyWall && (this.GetSprite(5)
            ?.SetAlpha(1), this.GetItem(3)
            ?.SetUIActive(!0), EncirclePlayLevelController_1.EncirclePlayLevelController.GetInstance()
            .IncreaseDifficultyRound())
    }
    aVg() {
        this.GetSprite(5)
            ?.SetAlpha(0), this.GetTexture(4)
            ?.SetAlpha(0), this.GetSprite(1)
            ?.SetAlpha(1), this.GetItem(3)
            ?.SetUIActive(!1), this._Vf?.StopSequenceByKey("Next", !0, !0)
    }
    ShowMonsterMoveEffect(e) {
        e ? this._Vf?.PlayOrReplaySequenceByName("Next") : this._Vf?.StopSequenceByKey("Next", !0, !0)
    }
    hVg(e) {
        return 1 === e ? EncircleDefine_1.LIMIT_WALL_ROUND1 : 2 === e ? EncircleDefine_1.LIMIT_WALL_ROUND2 :
            void 0
    }
    OnBeforeDestroy() {
        this._Vf?.Clear(), this._Vf = void 0
    }
    ShowSuccess() {
        this.E9 && this.E9 === EncircleHexType_1.EncircleHexType.Wall && this.GetItem(2)
            ?.SetUIActive(!0)
    }
    SetTabToggle(e) {
        this.GetExtendToggle(0)
            .SetToggleStateForce(e, !1)
    }
}
exports.EncirclePlayMapItemView = EncirclePlayMapItemView;
//# sourceMappingURL=EncirclePlayMapItemView.js.map
