"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerScoreItem = void 0;
const UE = require("ue"),
    Queue_1 = require("../../../../../../Core/Container/Queue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer");
class WheelTowerScoreItem {
    constructor(e, t) {
        this.Slf = e, this.sit = t, this.Mlf = new Map, this.Obi = void 0, this.Elf = new Queue_1.Queue, this.Rjt = !1, this.ICf = new Map, this.pGo = () => {
            this.ICf.forEach(e => {
                e.Clear()
            }), this.ICf.clear()
        }, this.Slf.GetRootActor().OnDestroyed.Add(this.pGo)
    }
    Refresh(i) {
        var e;
        this.Rjt ? this.Elf.Push(i) : (this.Rjt = !0, this.Obi === i || (void 0 !== this.Obi && this.Mlf.get(this.Obi)?.SetUIActive(!1), this.Obi = i, 0 === this.Obi) ? this.Jft() : this.Mlf.has(i) ? (this.Mlf.get(i)?.SetUIActive(!0), this.ICf.get(this.Obi)?.PlayOrReplaySequenceByName("Start"), this.Jft()) : (e = ModelManager_1.ModelManager.WheelTowerModel.GetScoreResourceIdByLevel(i), e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e), this.Slf.LoadPrefabAsync(e, this.sit).then(e => {
            var e = e.GetComponentByClass(UE.UIItem.StaticClass()),
                t = new LevelSequencePlayer_1.LevelSequencePlayer(e);
            t.PlayOrReplaySequenceByName("Start"), this.Mlf.set(i, e), this.ICf.set(i, t), this.Jft()
        })))
    }
    Jft() {
        var e;
        this.Rjt = !1, this.Elf.Empty || (e = this.Elf.Pop(), this.Refresh(e))
    }
}
exports.WheelTowerScoreItem = WheelTowerScoreItem;
//# sourceMappingURL=WheelTowerScoreItem.js.map