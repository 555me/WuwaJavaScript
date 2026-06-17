"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleAttrListScrollItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    RoleDefine_1 = require("../RoleDefine");
class RoleAttrListScrollItem extends UiPanelBase_1.UiPanelBase {
    constructor(e, i) {
        super(), this.SPe = void 0, this.Pe = void 0, this.pHe = () => !!this.Pe?.GetDesc(), this.ToggleEvent =
            e => {
                e = 1 === e, this.GetText(8)
                    .SetUIActive(e), this.GetItem(7)
                    .SetUIActive(e), e = e ? "Show" : "Hide";
                this.SPe && (this.SPe.StopCurrentSequence(), this.SPe.PlayLevelSequenceByName(e))
            }, this.E9 = i, this.CreateThenShowByActor(e.GetOwner())
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.ToggleEvent]
        ]
    }
    OnStart() {
        var e = this.GetExtendToggle(0);
        e.RootUIComp.SetUIActive(!0), e.CanExecuteChange.Unbind(), e.CanExecuteChange.Bind(this.pHe), this.SPe =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.GetItem(7)
            .SetUIActive(!1)
    }
    OnBeforeDestroy() {
        this.SPe && (this.SPe.Clear(), this.SPe = void 0)
    }
    ShowTemp(e, i) {
        this.GetSprite(1)
            .SetUIActive(i % 2 == 1), this.GetItem(9)
            .SetUIActive(i % 2 == 0);
        i = e, this.Pe = i, this.SetAttrValue(i), this.GetText(3)
            .ShowTextNew(i.GetName()), this.SetTextureByPath(i.GetIcon(), this.GetTexture(2)), e = i.GetDesc();
        e ? (this.GetItem(6)
                .SetUIActive(!0), this.GetText(8)
                .ShowTextNew(e)) : this.GetItem(6)
            .SetUIActive(!1)
    }
    SetAttrValue(e) {
        let i = void 0,
            t = void 0;
        var s, r;
        e.Id === RoleDefine_1.HP_ATTR_ID || e.Id === RoleDefine_1.ATTACK_ATTR_ID || e.Id === RoleDefine_1
            .DEF_ATTR_ID ? (i = e.BaseValue, t = e.AddValue) : i = e.Id === RoleDefine_1.STRENGTH_MAX_ID ? (e
                .BaseValue + e.AddValue) / 100 : e.BaseValue + e.AddValue, 1 === this.E9 ? (s = e.BaseValue + e
                .AddValue, t = e.Id === RoleDefine_1.STRENGTH_MAX_ID ? s / 100 : s, this.GetText(4)
                .SetText(ModelManager_1.ModelManager.AttributeModel.GetFormatAttributeValueString(e.Id, t)),
                this.GetText(5)
                .SetUIActive(!1)) : (this.GetText(4)
                .SetText(ModelManager_1.ModelManager.AttributeModel.GetFormatAttributeValueString(e.Id, i, e
                    .IsRatio)), s = this.GetText(5), t ? (r = 0 <= t ? "+" : StringUtils_1.EMPTY_STRING, s
                    .SetText(r + ModelManager_1.ModelManager.AttributeModel.GetFormatAttributeValueString(e.Id,
                        e.AddValue, e.IsRatio)), s.SetUIActive(!0)) : s.SetUIActive(!1))
    }
}
exports.RoleAttrListScrollItem = RoleAttrListScrollItem;
//# sourceMappingURL=RoleAttrListScrollItem.js.map
