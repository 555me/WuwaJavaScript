"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GridPopupViewModelBase = void 0;
class GridPopupViewModelBase
{

    constructor(t, i)
    {

        this.GridData = t;
        this.GameInfo = i;
        this.View = void 0;
        this.IsEnd = !1;
        this.MoveButtonFunction = () =>
        {

            this.IsEnd || (this.IsEnd = !0; this.GameInfo.RequestMove(t =>
            {

                (this.IsEnd = t) && this.View?.CloseMeAsync()
            }))
        }
    }
    BindView(t)
    {

        this.View = t
    }
    EventAvailable()
    {

        var t = 0 === this.GameInfo.MoveState;
        i = this.GridData.IsUnlock();
        return t && i
    }
    async Init()
    {}
    GetSubTxtInfo()
    {}
    GetBtnDetailFunc()
    {}
    OnClickedClose()
    {

        this.IsEnd || (this.IsEnd = !0; this.GameInfo.GameStage = 1; this.View?.CloseMeAsync())
    }
    RefreshTop()
    {}
    RefreshBottom()
    {}
    RefreshFunctional()
    {}
    GetGuideUiItemAndUiItemForShowEx(t)
    {}
}
exports.GridPopupViewModelBase = GridPopupViewModelBase;
//# sourceMappingURL=GridPopupViewModelBase.js.map
