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
        this.G_f = e, this.sit = t, this.F_f = new Map, this.Obi = void 0, this.N_f = new Queue_1.Queue, this.Rjt = !1, this.ayf = new Map, this.pGo = () => {
            this.ayf.forEach(e => {
                e.Clear()
            }), this.ayf.clear()
        }, this.G_f.GetRootActor().OnDestroyed.Add(this.pGo)
    }
    Refresh(i) {
        var e;
        this.Rjt ? this.N_f.Push(i) : (this.Rjt = !0, this.Obi === i || (void 0 !== this.Obi && this.F_f.get(this.Obi)?.SetUIActive(!1), this.Obi = i, 0 === this.Obi) ? this.Jft() : this.F_f.has(i) ? (this.F_f.get(i)?.SetUIActive(!0), this.ayf.get(this.Obi)?.PlayOrReplaySequenceByName("Start"), this.Jft()) : (e = ModelManager_1.ModelManager.WheelTowerModel.GetScoreResourceIdByLevel(i), e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e), this.G_f.LoadPrefabAsync(e, this.sit).then(e => {
            var e = e.GetComponentByClass(UE.UIItem.StaticClass()),
                t = new LevelSequencePlayer_1.LevelSequencePlayer(e);
            t.PlayOrReplaySequenceByName("Start"), this.F_f.set(i, e), this.ayf.set(i, t), this.Jft()
        })))
    }
    Jft() {
        var e;
        this.Rjt = !1, this.N_f.Empty || (e = this.N_f.Pop(), this.Refresh(e))
    }
}
exports.WheelTowerScoreItem = WheelTowerScoreItem;
//# sourceMappingURL=WheelTowerScoreItem.js.map