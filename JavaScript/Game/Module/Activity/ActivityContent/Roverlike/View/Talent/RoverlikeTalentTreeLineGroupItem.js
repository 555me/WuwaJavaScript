"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeTalentTreeLineGroupItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
RoverlikeTalentTreeDefine_1 = require("./RoverlikeTalentTreeDefine");
class RoverlikeTalentTreeLineGroupItem extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UIItem], [21, UE.UIItem]]
    }
    OnStart()
    {
        this.GetItem(12).SetUIActive(!1);
        this.GetItem(13).SetUIActive(!1);
        this.GetItem(14).SetUIActive(!1);
        this.GetItem(15).SetUIActive(!1);
        this.GetItem(16).SetUIActive(!1);
        this.GetItem(6).SetUIActive(!1);
        this.GetItem(7).SetUIActive(!1);
        this.GetItem(8).SetUIActive(!1);
        this.GetItem(9).SetUIActive(!1);
        this.GetItem(10).SetUIActive(!1);
        this.GetItem(11).SetUIActive(!1)
    }
    GetLockDotByIndex(e)
    {
        if (!(e < 0 || e >= RoverlikeTalentTreeDefine_1.ROVERLIKE_MAX_TALENT_NODES_IN_ROW)) return this.GetItem(0 + e)
    }
    GetUnlockDotByIndex(e)
    {
        if (!(e < 0 || e >= RoverlikeTalentTreeDefine_1.ROVERLIKE_MAX_TALENT_NODES_IN_ROW)) return this.GetItem(6 + e)
    }
    GetSolidLineByIndexInLineId(e)
    {
        e -= RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_LEFT_LINE_OFFSET;
        if (!(e < 0 || e >= RoverlikeTalentTreeDefine_1.ROVERLIKE_MAX_TALENT_NODES_IN_ROW - 1)) return this.GetItem(17 + e)
    }
    GetDashedLineByIndexInLineId(e)
    {
        e -= RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_LEFT_LINE_OFFSET;
        if (!(e < 0 || e >= RoverlikeTalentTreeDefine_1.ROVERLIKE_MAX_TALENT_NODES_IN_ROW - 1)) return this.GetItem(12 + e)
    }
    GetAllLines()
    {
        var i = [];
        for (let e = 0; e < RoverlikeTalentTreeDefine_1.ROVERLIKE_MAX_TALENT_NODES_IN_ROW - 1; e++) i.push(this.GetItem(17 + e)), i.push(this.GetItem(12 + e));
        return i
    }
    GetAllDots()
    {
        var i = [];
        for (let e = 0; e < RoverlikeTalentTreeDefine_1.ROVERLIKE_MAX_TALENT_NODES_IN_ROW; e++) i.push(this.GetItem(0 + e)), i.push(this.GetItem(6 + e));
        return i
    }
    GetDotNodeIndicesByLineId(e)
    {
        var i = [];
        t = (0, RoverlikeTalentTreeDefine_1.roverlikeLineIndex2NodeIndex)(e);
        return t !== e && (i.push(t), e >= RoverlikeTalentTreeDefine_1.ROVERLIKE_TALENT_TREE_LEFT_LINE_OFFSET) && i.push(t + 1), i
    }
}
exports.RoverlikeTalentTreeLineGroupItem = RoverlikeTalentTreeLineGroupItem;
//# sourceMappingURL=RoverlikeTalentTreeLineGroupItem.js.map
