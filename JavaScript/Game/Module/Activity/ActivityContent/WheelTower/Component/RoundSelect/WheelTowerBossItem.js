"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerBossItem = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    MS_PER_SEC = 1e3,
    HP_BAR_ANIMATION_SPEED_MULTIPLE = 1.5,
    roundBgDefine = [
        "/Game/Aki/UI/UIResources/UiActivity/Atlas/ActivityMowingTower/MowingTower30/SP_RoundNumBg.SP_RoundNumBg",
        "/Game/Aki/UI/UIResources/UiActivity/Atlas/ActivityMowingTower/MowingTower30/SP_RoundNumBgYellow.SP_RoundNumBgYellow",
        "/Game/Aki/UI/UIResources/UiActivity/Atlas/ActivityMowingTower/MowingTower30/SP_RoundNumBgRed.SP_RoundNumBgRed"
    ];
class WheelTowerBossItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.vrf = 0, this.WYl = void 0, this.SRf = void 0, this.It_ = void 0, this.ije =
        () => {
            this.WYl?.(this.GridIndex, this.vrf)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UISprite],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UITexture],
            [8, UE.UIItem],
            [9, UE.UISprite],
            [10, UE.UIItem],
            [11, UE.UISprite],
            [12, UE.UIText],
            [13, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.ije]
        ]
    }
    async OnBeforeStartAsync() {
        this.It_ = new TagItem, await this.It_.CreateThenShowByActorAsync(this.GetItem(13)
            .GetOwner())
    }
    OnStart() {
        this.GetItem(3)
            ?.SetUIActive(!1)
    }
    OnBeforeDestroy() {
        this.MRf()
    }
    Refresh(e, i, t) {
        if (this.nOe(e, t), void 0 !== e.StartPercent) {
            const s = this.GetSprite(9),
                r = (s.SetUIActive(!0), e.StartPercent / 100),
                o = e.BossInfo.HpPercentage / 100;
            s.SetFillAmount(r);
            let i = 0;
            this.MRf(), this.SRf = TimerSystem_1.GameplayTimerSystem.Forever(e => {
                i = MathUtils_1.MathUtils.Clamp(i + e * HP_BAR_ANIMATION_SPEED_MULTIPLE / MS_PER_SEC, 0,
                    1), s.SetFillAmount(MathUtils_1.MathUtils.Lerp(r, o, i)), 1 <= i && this.MRf()
            }, TimerSystem_1.MIN_TIME)
        }
    }
    MRf() {
        TimerSystem_1.GameplayTimerSystem.Has(this.SRf) && TimerSystem_1.GameplayTimerSystem.Remove(this.SRf)
    }
    nOe(e, i) {
        var e = e.BossInfo,
            t = (this.vrf = e.WaveConfigId, ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(e
                .WaveConfigId)),
            i = (this.GetText(2)
                ?.ShowTextNew(t.Name), this.HMf(i + 1), this.SetTextureShowUntilLoaded(t.Icon, this.GetTexture(
                    7)), e.HpPercentage),
            i = (this.GetText(5)
                ?.SetText(i + "%"), this.GetSprite(4)
                ?.SetFillAmount(i / 100), e.HpPercentage <= 0),
            i = (this.SetFinished(i), this.GetItem(8)
                ?.SetUIActive(!1), this.It_?.Refresh(t.TagIdList[0]), ModelManager_1.ModelManager
                .WheelTowerModel.EndlessMode);
        this.GetItem(10)
            ?.SetUIActive(i), i && (this.GetText(12)
                ?.SetText("R" + e.Round), this.eHf(e.Round))
    }
    eHf(e) {
        e -= 1;
        let i = void 0;
        i = e < roundBgDefine.length ? roundBgDefine[e] : roundBgDefine[roundBgDefine.length - 1], this
            .SetSpriteByPath(i, this.GetSprite(11), !1)
    }
    HMf(e) {
        this.GetText(1)
            ?.SetText(e.toString())
    }
    SetFinished(e) {
        this.GetItem(6)
            ?.SetUIActive(e);
        var i = this.GetTexture(7);
        i?.SetChangeColor(e, i.changeColor)
    }
    SetTagVisible(e) {
        this.It_?.SetUiActive(e)
    }
    SetCurrentChallenge(e) {
        this.GetItem(8)
            ?.SetUIActive(e)
    }
    SetClickCallback(e) {
        this.WYl = e
    }
}
exports.WheelTowerBossItem = WheelTowerBossItem;
class TagItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UISprite]
        ]
    }
    Refresh(e) {
        e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetTagConfigByTagId(e);
        this.GetText(1)
            .ShowTextNew(e.Name), this.GetSprite(0)
            .SetColor(UE.Color.FromHex(e.Color)), this.SetSpriteByPath(e.Path, this.GetSprite(2), !1)
    }
}
//# sourceMappingURL=WheelTowerBossItem.js.map
