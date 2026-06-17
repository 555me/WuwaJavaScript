"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuickHackRamManager = void 0;
class QuickHackRamManager
{

    constructor()
    {

        this.Param = 0;
        this.OnCurrentRamChange = void 0;
        this.OnMaxRamChange = void 0
    }
    Init(i, s, t)
    {

        this.Param = i;
        this.OnCurrentRamChange = s;
        this.OnMaxRamChange = t
    }
    Clear()
    {

        this.Param = 0;
        this.OnCurrentRamChange = void 0;
        this.OnMaxRamChange = void 0
    }
}
exports.QuickHackRamManager = QuickHackRamManager;
//# sourceMappingURL=QuickHackRamManager.js.map
