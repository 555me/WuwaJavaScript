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
        this.euf = e, this.sit = t, this.tuf = new Map, this.Obi = void 0, this.iuf = new Queue_1.Queue, this
            .Rjt = !1, this.Myf = new Map, this.pGo = () => {
                this.Myf.forEach(e => {
                    e.Clear()
                }), this.Myf.clear()
            }, this.euf.GetRootActor()
            .OnPreDestroyed.Add(this.pGo)
    }
    Refresh(i) {
        var e;
        this.Rjt ? this.iuf.Push(i) : (this.Rjt = !0, this.Obi === i || (void 0 !== this.Obi && this.tuf.get(this
                .Obi)
            ?.SetUIActive(!1), this.Obi = i, 0 === this.Obi) ? this.Jft() : this.tuf.has(i) ? (this.tuf.get(
                i)
            ?.SetUIActive(!0), this.Myf.get(this.Obi)
            ?.PlayOrReplaySequenceByName("Start"), this.Jft()) : (e = ModelManager_1.ModelManager
            .WheelTowerModel.GetScoreResourceIdByLevel(i), e = ConfigManager_1.ConfigManager
            .UiResourceConfig.GetResourcePath(e), this.euf.LoadPrefabAsync(e, this.sit)
            .then(e => {
                var e = e.GetComponentByClass(UE.UIItem.StaticClass()),
                    t = new LevelSequencePlayer_1.LevelSequencePlayer(e);
                t.PlayOrReplaySequenceByName("Start"), this.tuf.set(i, e), this.Myf.set(i, t), this
                .Jft()
            })))
    }
    Jft() {
        var e;
        this.Rjt = !1, this.iuf.Empty || (e = this.iuf.Pop(), this.Refresh(e))
    }
}
exports.WheelTowerScoreItem = WheelTowerScoreItem;
//# sourceMappingURL=WheelTowerScoreItem.js.map
