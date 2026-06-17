"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SeekTraceModel = exports.SeekTraceItemData = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
class SeekTraceItemData
{

    constructor()
    {

        this.ItemType = 0;
        this.BasePosition = [0, 0];
        this.FilledPositionOffsetList = [];
        this.FilledIndexSet = new Set;
        this.IsValid = !0
    }
}
exports.SeekTraceItemData = SeekTraceItemData;
class SeekTraceModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.IsGameFinish = !1;
        this.GameFinishResult = !1;
        this.Config = void 0;
        this.AddStep = 0;
        this.PanelWidth = 0;
        this.PanelHeight = 0;
        this.ResetTimes = 0;
        this.RemainUiAfterCompletion = !1;
        this.CurrentInteractEntityId = -1;
        this.IconType = IAction_1.ETraceTracingImageType.Type1;
        this.OnSeekTraceFinish = void 0;
        this.StepLimit = 0;
        this.ItemDataList = void 0;
        this.EnableGridList = void 0;
        this.SelectedItem = void 0;
        this.SelectedStartPosition = void 0;
        this.SelectedStartFilledIndexSet = void 0;
        this.IndexToItemMap = void 0;
        this.PreSelectedIndexToItemsMap = void 0;
        this.ItemToPreSelectedIndexSetMap = void 0;
        this.MainItemMap = void 0
    }
}
exports.SeekTraceModel = SeekTraceModel;
//# sourceMappingURL=SeekTraceModel.js.map
