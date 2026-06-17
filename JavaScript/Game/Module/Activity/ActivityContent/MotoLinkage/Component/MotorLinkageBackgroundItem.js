"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorLinkageBackgroundItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    MotorLinkageStickerItem_1 = require("./MotorLinkageStickerItem");
class MotorLinkageBackgroundItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this._Dm = 0, this.hLt = 0, this.r4f = void 0, this.o4f = void 0, this.SPe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.r4f = new MotorLinkageStickerItem_1.MotorLinkageStickerItem, e.push(this.r4f
            .CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())), this.o4f = new MotorLinkageStickerItem_1.MotorLinkageStickerItem, e.push(this
            .o4f.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner())), await Promise.all(e)
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.r4f.ClickToggleCallback =
            () => {
                this.N8e(0)
            }, this.o4f.ClickToggleCallback = () => {
                this.N8e(1)
            }, this.R3a(), this.J9f()
    }
    OnBeforeDestroy() {
        this.SPe?.Clear()
    }
    OnBeforeShow() {
        this.Refresh()
    }
    Refresh(e = !1) {
        ConfigManager_1.ConfigManager.ActivityMotorLinkageConfig.GetIpConfig(this._Dm) && (this.R3a(), e || this
            .SPe?.PlaySequencePurely("Start"))
    }
    R3a() {
        var e = ConfigManager_1.ConfigManager.ActivityMotorLinkageConfig.GetIpConfig(this._Dm);
        e && (this.r4f?.Refresh(e.IpStickerList[0]), this.o4f?.Refresh(e.IpStickerList[1]))
    }
    SetIpId(e) {
        this._Dm = e
    }
    N8e(e) {
        (0 === e ? this.o4f : this.r4f)
        ?.SetToggleSelect(!1), this.hLt = e, this.SPe?.PlayOrReplaySequenceByName("Switch")
    }
    RefreshTexture() {
        this.GetItem(1)
            ?.SetUIActive(0 === this.hLt), this.GetItem(3)
            ?.SetUIActive(1 === this.hLt)
    }
    J9f() {
        this.r4f && !this.r4f.IsReceived() ? this.r4f.SetToggleSelect(!0, !0) : this.o4f && !this.o4f
            .IsReceived() ? this.o4f.SetToggleSelect(!0, !0) : this.r4f?.SetToggleSelect(!0, !0), this
            .RefreshTexture()
    }
}
exports.MotorLinkageBackgroundItem = MotorLinkageBackgroundItem;
//# sourceMappingURL=MotorLinkageBackgroundItem.js.map
