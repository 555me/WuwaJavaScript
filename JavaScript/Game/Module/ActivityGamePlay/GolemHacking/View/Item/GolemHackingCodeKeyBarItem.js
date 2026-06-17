"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GolemHackingCodeKeyBarItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer");
class GolemHackingCodeKeyBarItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OnAnimEndCallback = void 0, this.SequencePlayer = void 0, this.CurState = 0,
            this.yct = () => {
                this.OnAnimEndCallback && this.OnAnimEndCallback()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite]
        ]
    }
    OnStart() {
        this.SequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), this
            .SequencePlayer.BindSequenceCloseEvent(this.yct)
    }
    Refresh(e, s, t) {
        this.SequencePlayer?.IsPlayingSequence("Success") && this.SequencePlayer?.StopSequenceByKey("Success"),
            this.SequencePlayer?.IsPlayingSequence("Fail") && this.SequencePlayer?.StopSequenceByKey("Fail"),
            this.GetSprite(0)
            ?.SetUIActive(1 === e), this.GetSprite(1)
            ?.SetUIActive(2 === e), this.CurState !== e && 0 === this.CurState ? this.SequencePlayer
            ?.PlayOrReplaySequenceByName(1 === e ? "Success" : "Fail") : 0 !== e && this.yct(), this.CurState =
            e
    }
}
exports.GolemHackingCodeKeyBarItem = GolemHackingCodeKeyBarItem;
//# sourceMappingURL=GolemHackingCodeKeyBarItem.js.map
