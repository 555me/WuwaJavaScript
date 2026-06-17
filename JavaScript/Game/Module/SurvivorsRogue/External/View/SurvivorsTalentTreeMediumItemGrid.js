"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SurvivorsTalentTreeMediumItemGrid = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
UiManager_1 = require("../../../../Ui/UiManager");
LoopScrollMediumItemGrid_1 = require("../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class SurvivorsTalentTreeMediumItemGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{

    OnRefresh(i, e, o)
    {

        const t = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsItem(i);
        var r;
        t && (r = {

            Type: 4,
            BottomTextId: t.Name,
            IconPath: t.Icon,
            QualityId: t.Quality
        }; this.Apply(r); this.BindOnExtendToggleClicked(e =>
        {

            var r = {

                Type: 0,
                Id: i,
                Index: o,
                QualityId: t.Quality,
                TitleId: t.Name,
                DescId: t.Desc,
                UseToggle: !1,
                IsLevelUp: !1
            };
            UiManager_1.UiManager.OpenView("SurvivorsCardTips", r)
        }); this.BindOnCanExecuteChange(() => !1))
    }
}
exports.SurvivorsTalentTreeMediumItemGrid = SurvivorsTalentTreeMediumItemGrid;
//# sourceMappingURL=SurvivorsTalentTreeMediumItemGrid.js.map
