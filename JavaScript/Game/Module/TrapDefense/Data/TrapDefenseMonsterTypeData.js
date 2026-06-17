"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseMonsterTypeData = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
class TrapDefenseMonsterTypeData {
    constructor(e) {
        this.Id = 0, this.Config = void 0, this.Fjc = [], this.Id = e
    }
    static Create(e) {
        var t = new TrapDefenseMonsterTypeData(e.Id);
        return t.Config = e, t.AU(), t
    }
    AU() {}
    GetMonsterDataList(e = !0) {
        return this.Fjc.length <= 0 && (ModelManager_1.ModelManager.TrapDefenseModel.ViewModelMonster
                .GetMonsterMap()
                .forEach(e => {
                    e.ConfigType.RiskType === this.Id && this.Fjc.push(e)
                }), this.Fjc.sort((e, t) => e.SortId - t.SortId)), e ? this.Fjc.filter(e => e.InTheInstance) : this
            .Fjc
    }
}
exports.TrapDefenseMonsterTypeData = TrapDefenseMonsterTypeData;
//# sourceMappingURL=TrapDefenseMonsterTypeData.js.map
