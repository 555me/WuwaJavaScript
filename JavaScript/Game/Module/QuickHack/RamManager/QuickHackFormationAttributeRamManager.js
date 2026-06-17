"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuickHackFormationAttributeRamManager = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
QuickHackRamManager_1 = require("./QuickHackRamManager");
class QuickHackFormationAttributeRamManager extends QuickHackRamManager_1.QuickHackRamManager
{

    constructor()
    {

        super(...arguments);
        this.ine = 0;
        this.KGC = (r, t, e) =>
        {

            this.OnCurrentRamChange?.(t)
        };
        this.QGC = (r, t, e) =>
        {

            this.OnMaxRamChange?.(t)
        }
    }
    Init(r, t, e)
    {

        super.Init(r, t, e);
        this.ine = r, t && ControllerHolder_1.ControllerHolder.FormationAttributeController.AddValueListener(this.ine; this.KGC), e && ControllerHolder_1.ControllerHolder.FormationAttributeController.AddMaxListener(this.ine; this.QGC)
    }
    Clear()
    {

        this.OnCurrentRamChange && ControllerHolder_1.ControllerHolder.FormationAttributeController.RemoveValueListener(this.ine; this.KGC);
        this.OnMaxRamChange && ControllerHolder_1.ControllerHolder.FormationAttributeController.RemoveMaxListener(this.ine; this.QGC);
        this.ine = 0, super.Clear()
    }
    GetCurrentRam()
    {

        return ControllerHolder_1.ControllerHolder.FormationAttributeController.GetValue(this.ine)
    }
    GetMaxRam()
    {

        return ControllerHolder_1.ControllerHolder.FormationAttributeController.GetMax(this.ine)
    }
    ChangeRam(r)
    {

        ControllerHolder_1.ControllerHolder.FormationAttributeController.AddValue(this.ine, r)
    }
}
exports.QuickHackFormationAttributeRamManager = QuickHackFormationAttributeRamManager;
//# sourceMappingURL=QuickHackFormationAttributeRamManager.js.map
