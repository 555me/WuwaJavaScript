"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPinballWeaponSubEntryById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PinballWeaponSubEntry_1 = require("../Config/PinballWeaponSubEntry"),
    DB = "db_pinballbattle.db",
    FILE = "x.星弹奇游_武器.xlsx",
    TABLE = "PinballWeaponSubEntry",
    COMMAND = "select BinData from `PinballWeaponSubEntry` where Id=?",
    KEY_PREFIX = "PinballWeaponSubEntryById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPinballWeaponSubEntryById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configPinballWeaponSubEntryById.GetConfig"),
    CONFIG_STAT_PREFIX = "configPinballWeaponSubEntryById.GetConfig(";
exports.configPinballWeaponSubEntryById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            i = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (o) {
                var e = KEY_PREFIX + `#${n})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (a) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n])) {
                e = void 0;
                if ([i, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), i) {
                    const a = PinballWeaponSubEntry_1.PinballWeaponSubEntry.getRootAsPinballWeaponSubEntry(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return o && (i = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, a)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PinballWeaponSubEntryById.js.map
