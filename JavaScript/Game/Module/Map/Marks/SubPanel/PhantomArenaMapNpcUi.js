"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaMapNpcUi = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer"),
    PhantomArenaDefine_1 = require("../../../PhantomArena/PhantomArenaDefine");
class PhantomArenaMapNpcUi extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.aHf = !1, this.MCt = 0, this.A4_ = e => {
            "Start" === e && this.aHf && (this.SPe?.PlaySequence("Unlock"), this.aHf = !1)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UITexture],
            [6, UE.UITexture]
        ]
    }
    OnStart() {
        this.SPe = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.SPe.BindOnEndSequenceEvent(this
            .A4_)
    }
    OnAfterShow() {
        this.SPe?.PlaySequence("Start")
    }
    SetData(e) {
        var a, r;
        this.MCt !== e && (this.MCt = e, (a = ConfigManager_1.ConfigManager.PhantomArenaConfig
            ?.GetPhantomBattleChallengeByMarkId(e)) ? (r = ModelManager_1.ModelManager.PhantomArenaModel
            ?.GetPermanentChallengeStateById(a.Id), this.GetTexture(6)
            ?.SetUIActive(2 === r), this.GetItem(4)
            ?.SetUIActive(2 === r), this.GetItem(3)
            ?.SetUIActive(0 === r), r = ModelManager_1.ModelManager.PhantomArenaModel
            ?.GetPermanentChallengeData(a.Id)
            ?.lpf ?? !0 ? a.NpcMapHead : ConfigManager_1.ConfigManager.UiResourceConfig
            ?.GetResourcePath(PhantomArenaDefine_1.MYSTERY_NPC_HEAD), this.TrySetTextureByPath(r, this
                .GetTexture(2)), this.GetText(1)
            ?.SetText(a.NpcNumber), (r = ModelManager_1.ModelManager.PhantomArenaModel
                ?.GetPermanentPhantomArenaActivityData()
                ?.GetCurrentUnlockChallengeIds())
            ?.has(a.Id) && (this.aHf = !0, r.delete(a.Id))) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "PhantomArena", 87, "PhantomArenaMapNpcUi找不到对应的挑战数据", ["markId", e]))
    }
    OnBeforeDestroy() {
        this.SPe?.Clear()
    }
}
exports.PhantomArenaMapNpcUi = PhantomArenaMapNpcUi;
//# sourceMappingURL=PhantomArenaMapNpcUi.js.map
