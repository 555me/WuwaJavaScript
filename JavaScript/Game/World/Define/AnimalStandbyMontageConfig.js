"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnimalStandbyMontageConfig = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    AnimalStandbyMontageByBp_1 = require("../../../Core/Define/ConfigQuery/AnimalStandbyMontageByBp"),
    ConfigBase_1 = require("../../../Core/Framework/ConfigBase"),
    IGlobal_1 = require("../../../UniverseEditor/Interface/IGlobal"),
    PublicUtil_1 = require("../../Common/PublicUtil");
class AnimalStandbyMontageConfig extends ConfigBase_1.ConfigBase {
    constructor() {
        super(...arguments), this.sPd = void 0
    }
    OnInit() {
        return this.sPd = new Map, !0
    }
    OnClear() {
        return !(this.sPd = void 0)
    }
    aPd(t, e) {
        t = AnimalStandbyMontageByBp_1.configAnimalStandbyMontageByBp.GetConfigList(t, !1);
        if (!t) return !1;
        e.length = 0;
        for (const i of t) e.push(i);
        return !0
    }
    GetAnimalStandbyMontageData(t) {
        if (PublicUtil_1.PublicUtil.UseDbConfig()) {
            if (!this.sPd.get(t)) {
                var e = [];
                if (!this.aPd(t, e)) return;
                this.sPd.set(t, e)
            }
            const i = this.sPd.get(t);
            return i ? i : void 0
        }
        this.ver();
        const i = this.sPd.get(t);
        if (i) return i
    }
    ver() {
        let t = (0, PublicUtil_1.getConfigPath)(IGlobal_1.globalConfig.AnimalStandbyTagPath);
        if (PublicUtil_1.PublicUtil.IsUseTempData() || (t = (0, PublicUtil_1.getConfigPath)(IGlobal_1
                .globalConfigTemp.AnimalStandbyTagPath)), UE.BlueprintPathsLibrary.FileExists(t)) {
            var e = (0, puerts_1.$ref)(""),
                e = (UE.KuroStaticLibrary.LoadFileToString(e, t), e = (0, puerts_1.$unref)(e), JSON.parse(e));
            for (const i of e) i.Bp && "" !== i.Bp && (this.sPd.has(i.Bp) || this.sPd.set(i.Bp, []), this.sPd
                .get(i.Bp)
                .push(i))
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 50, "不存在AnimalStandbyTag.json文件。", ["Path",
            t])
    }
}
exports.AnimalStandbyMontageConfig = AnimalStandbyMontageConfig;
//# sourceMappingURL=AnimalStandbyMontageConfig.js.map
