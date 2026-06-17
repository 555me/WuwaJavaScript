"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuickHackFixRamManager = void 0;
const QuickHackRamManager_1 = require("./QuickHackRamManager");
class QuickHackFixRamManager extends QuickHackRamManager_1.QuickHackRamManager
{

    constructor()
    {

        super(...arguments);
        this.$GC = 0;
        this.WGC = 0
    }
    Init(a, e, t)
    {

        super.Init(a, e, t);
        this.WGC = a;
        this.$GC = a
    }
    Clear()
    {

        super.Clear();
        this.$GC = 0;
        this.WGC = 0
    }
    GetCurrentRam()
    {

        return this.WGC
    }
    GetMaxRam()
    {

        return this.$GC
    }
    ChangeRam(a)
    {

        this.WGC += a;
        this.OnCurrentRamChange?.(this.WGC)
    }
}
exports.QuickHackFixRamManager = QuickHackFixRamManager;
//# sourceMappingURL=QuickHackFixRamManager.js.map
