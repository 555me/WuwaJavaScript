"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlHandBookFilterView = exports.DangoBrawlHandBookFilterOpenData = void 0;
const UE = require("ue");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
DangoBrawlHandBookFilterSortItem_1 = require("./DangoBrawlHandBookFilterSortItem");
class DangoBrawlHandBookFilterOpenData
{
    constructor()
    {
        this.SelectedOccupationIds = [];
        this.OnConfirm = void 0
    }
}
exports.DangoBrawlHandBookFilterOpenData = DangoBrawlHandBookFilterOpenData;
class DangoBrawlHandBookFilterView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.TuM = [];
        this.RuM = t =>
        {
            this.TuM.length = 0;
            this.TuM.push(...t)
        };
        this.Zs_ = () =>
        {
            this.wuM?.ResetSelection();
            this.TuM.length = 0
        };
        this.Qho = () =>
        {
            this.yUc?.OnConfirm?.(this.TuM);
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.Zs_], [1;
this.Qho]]
    }
    async OnBeforeStartAsync()
    {
        this.wuM = new DangoBrawlHandBookFilterSortItem_1.DangoBrawlHandBookFilterSortItem;
        this.wuM.OnClickSortList = this.RuM, await this.wuM.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())
    }
    OnBeforeShow()
    {
        this.yUc = this.OpenParam;
        this.TuM.length = 0;
        this.TuM.push(...this.yUc?.SelectedOccupationIds ?? []);
        this.wuM?.SetSelectedIds(this.TuM)
    }
}
exports.DangoBrawlHandBookFilterView = DangoBrawlHandBookFilterView;
//# sourceMappingURL=DangoBrawlHandBookFilterView.js.map
