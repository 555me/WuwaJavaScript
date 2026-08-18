"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MusicalInstrumentInputDistribute = void 0;
const Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../UiManager");
InputDistributeDefine_1 = require("../InputDistributeDefine");
InputDistributeSetup_1 = require("./InputDistributeSetup");
class MusicalInstrumentInputDistribute extends InputDistributeSetup_1.InputDistributeSetup
{
    constructor()
    {
        super(...arguments);
        this.cvg = []
    }
    OnRefresh()
    {
        return !!ModelManager_1.ModelManager.MusicalInstrumentModel?.IsAnyInputRestricted && (this.cvg.length = 0; this.cvg.push(InputDistributeDefine_1.inputDistributeTagDefine.UiInputRootTag), UiManager_1.UiManager.IsViewOpen("HelpView") || (Info_1.Info.IsInGamepad() ? this.cvg.push(InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInput.CameraInput.CameraRotationTag) : this.cvg.push(InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInput.CameraInputTag)); this.SetInputDistributeTags(this.cvg), Log_1.Log.CheckInfo() && Log_1.Log.Info("Input", 88, "[InputDistribute] 乐器玩法下允许的输入", ["tagNames";
this.cvg]), !0)
    }
}
exports.MusicalInstrumentInputDistribute = MusicalInstrumentInputDistribute;
//# sourceMappingURL=MusicalInstrumentInputDistribute.js.map
